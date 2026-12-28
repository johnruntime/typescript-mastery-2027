# Module 07: Backend development

[Home](../README.md) · [Previous module](../06-frontend-development/README.md) · [Next module](../08-type-safe-engineering/README.md)

One task API, built in [demo](demo/package.json) with both Express and Fastify.

| Lesson | Covers |
|--------|--------|
| [Node.js with TypeScript](nodejs-with-typescript/README.md) | runtime, configuration, shutdown |
| [REST APIs](rest-apis/README.md) | resources, status codes, pagination |
| [Express](express/README.md) | a small, widely used framework |
| [Fastify](fastify/README.md) | plugins, hooks, built-in logging |
| [Middleware](middleware/README.md) | the request pipeline |
| [Request validation](validation/README.md) | checking input with Zod |
| [Errors and logging](error-handling-and-logging/README.md) | safe responses, structured logs |
| [Authentication](authentication/README.md) | Argon2id, JWT, refresh rotation, rate limiting |
| [Authorization](authorization/README.md) | roles and ownership |
| [PostgreSQL](postgres/README.md) | pooling, transactions, migrations |
| [Drizzle and Prisma](orms/README.md) | typed database access |
| [MongoDB](mongodb/README.md) | documents, validation, indexes |
| [Redis](redis/README.md) | caching, shared rate limits |
| [Background jobs](background-jobs/README.md) | BullMQ, retries, idempotency |
| [WebSockets](websockets/README.md) | authentication, rooms, heartbeats |
| [NestJS](nestjs/README.md) | modules, injection, validation |
| [Clean architecture](clean-architecture/README.md) | domain, use cases, adapters |

## Module project

Build an order API: PostgreSQL storage, authentication, a receipt email job and a WebSocket status update.

## Run it

```bash
cd 07-backend-development/demo
npm install
npm run check
npm run start:express   # or start:fastify
```

The demos are for learning. The API and authentication demos keep data in memory, so do not deploy them.
