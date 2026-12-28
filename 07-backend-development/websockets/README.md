# WebSockets

[Previous](../background-jobs/README.md) · [Module](../README.md) · [Next](../nestjs/README.md)

A WebSocket is a long-lived, two-way connection. Use it for chat and live collaboration. If only the server sends updates, Server-Sent Events are simpler.

- Authenticate when the connection is opened. Browsers cannot set an `Authorization` header here, so use a cookie (and check `Origin`) or a short-lived ticket.
- Validate every message and limit its size.
- Send pings to find dead connections.
- With several servers, broadcast through a shared channel such as Redis publish/subscribe.
- Clients must reconnect with backoff.

The demo has no `Origin` check or per-connection rate limit; add both before public use.

## Code

- [messages.ts](../websockets/demo/src/messages.ts)
- [server.ts](../websockets/demo/src/server.ts)
- [tests](../websockets/demo/test/chat.test.ts)

## Exercise

Limit each connection to five messages per second.
