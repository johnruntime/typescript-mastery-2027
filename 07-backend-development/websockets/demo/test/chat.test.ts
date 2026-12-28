import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { WebSocket } from "ws";
import { createChatServer } from "../src/server.ts";

const users: Record<string, string> = { "Bearer a": "amna", "Bearer b": "bilal" };

test("chat rooms, validation and authentication", { timeout: 10_000 }, async (t) => {
  const chat = createChatServer((request) => users[request.headers.authorization ?? ""]);
  chat.server.listen(0);
  await once(chat.server, "listening");
  t.after(() => chat.close());
  const address = chat.server.address();
  assert.ok(typeof address === "object" && address !== null);
  const url = `ws://127.0.0.1:${address.port}`;

  const connect = async (token: string) => {
    const ws = new WebSocket(url, { headers: { authorization: token } });
    await once(ws, "open");
    return ws;
  };
  const ask = async (ws: WebSocket, message: string) => {
    const reply = once(ws, "message");
    ws.send(message);
    return JSON.parse(String((await reply)[0]));
  };

  const rejected = new WebSocket(url);
  const [error] = await once(rejected, "error");
  assert.match(String(error), /401/);

  const amna = await connect("Bearer a");
  const bilal = await connect("Bearer b");
  assert.equal((await ask(amna, "not json")).type, "error");
  assert.equal((await ask(amna, JSON.stringify({ type: "say", text: "hi" }))).type, "error");
  await ask(amna, JSON.stringify({ type: "join", room: "ts" }));
  await ask(bilal, JSON.stringify({ type: "join", room: "ts" }));

  const heard = once(bilal, "message");
  amna.send(JSON.stringify({ type: "say", text: "hello" }));
  assert.deepEqual(JSON.parse(String((await heard)[0])), {
    type: "said",
    from: "amna",
    text: "hello",
  });
});
