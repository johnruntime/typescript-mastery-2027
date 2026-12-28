# Module 07: Backend development

[Home](../README.md) · [Previous module](../06-frontend-development/README.md)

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

Still to be written: authentication, authorisation, PostgreSQL, MongoDB, Redis, background jobs, WebSockets, NestJS and clean architecture.

## Run it

```bash
cd 07-backend-development/demo
npm install
npm run check
npm run start:express   # or start:fastify
```

The demo keeps data in memory and has no authentication yet, so do not deploy it.
