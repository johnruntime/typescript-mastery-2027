import { createServer, type IncomingMessage } from "node:http";
import { WebSocket, WebSocketServer } from "ws";
import { clientMessage, type ServerMessage } from "./messages.ts";

type Client = { user: string; room?: string; alive: boolean };

const send = (socket: WebSocket, message: ServerMessage) => socket.send(JSON.stringify(message));

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export function createChatServer(
  authenticate: (request: IncomingMessage) => string | undefined,
  heartbeatMs = 30_000,
) {
  const server = createServer();
  const sockets = new WebSocketServer({ noServer: true, maxPayload: 4096 });
  const clients = new Map<WebSocket, Client>();

  // Authenticate during the upgrade, before a connection exists.
  server.on("upgrade", (request, socket, head) => {
    const user = authenticate(request);
    if (!user) {
      socket.end("HTTP/1.1 401 Unauthorized\r\n\r\n");
      return;
    }
    sockets.handleUpgrade(request, socket, head, (ws) => {
      const client: Client = { user, alive: true };
      clients.set(ws, client);
      ws.on("pong", () => (client.alive = true));
      ws.on("close", () => clients.delete(ws));
      ws.on("error", () => ws.terminate());
      ws.on("message", (data) => {
        const parsed = clientMessage.safeParse(parseJson(data.toString()));
        if (!parsed.success) return send(ws, { type: "error", message: "Invalid message" });

        const message = parsed.data;
        if (message.type === "join") {
          client.room = message.room;
          return send(ws, { type: "joined", room: message.room });
        }
        if (!client.room) return send(ws, { type: "error", message: "Join a room first" });
        for (const [other, peer] of clients) {
          if (peer.room === client.room && other.readyState === WebSocket.OPEN) {
            send(other, { type: "said", from: client.user, text: message.text });
          }
        }
      });
    });
  });

  // Remove connections that stopped answering.
  const heartbeat = setInterval(() => {
    for (const [ws, client] of clients) {
      if (!client.alive) ws.terminate();
      else {
        client.alive = false;
        ws.ping();
      }
    }
  }, heartbeatMs);

  return {
    server,
    async close() {
      clearInterval(heartbeat);
      for (const ws of clients.keys()) ws.close(1001, "Server shutting down");
      await new Promise<void>((resolve) => sockets.close(() => resolve()));
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
}
