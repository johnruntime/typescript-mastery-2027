# Node.js with TypeScript

[Module](../README.md) · [Next](../rest-apis/README.md)

Node.js runs JavaScript on a server. One thread runs your code while I/O happens in the background, so it suits work that mostly waits on databases and networks. Move heavy computation to worker threads.

## Running TypeScript

Current Node versions strip types and run `.ts` files directly. They do not check types, so run `tsc --noEmit` in CI. See [module 02](../../02-typescript-fundamentals/installation/README.md).

## Configuration

Environment variables are strings and may be missing. Validate them once at startup and export a typed object. Commit `.env.example`, never `.env`. Node can load a file with `node --env-file=.env`.

## Graceful shutdown

Platforms send `SIGTERM` before stopping a process. Stop accepting work, finish what is running, close connections, and exit, with a time limit.

```mermaid
sequenceDiagram
  Platform->>App: SIGTERM
  App->>App: stop accepting connections
  App->>App: finish requests in progress
  App->>Platform: exit 0
```

## Code

- [src/config.ts](../demo/src/config.ts)
- [src/shutdown.ts](../demo/src/shutdown.ts)

## Exercise

Add a `DATABASE_URL` setting that must be a `postgres` URL, and test that a bad value stops startup.
