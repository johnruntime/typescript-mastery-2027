# Middleware

[Previous](../fastify/README.md) · [Module](../README.md) · [Next](../validation/README.md)

Middleware runs in order around your handlers: logging, parsing, authentication, rate limiting, then the route, then error handling.

```mermaid
flowchart LR
  Q[request] --> L[log] --> B[parse body] --> H[route] --> A[response]
  H -.->|error| E[error handler] --> A
```

In Express, call `next()` or send a response, never neither. An error handler has four parameters. Fastify uses lifecycle hooks such as `onRequest` and `preHandler`.

## Code

- [src/express/middleware.ts](../demo/src/express/middleware.ts)
- [src/express/app.ts](../demo/src/express/app.ts)

## Exercise

Write middleware that rejects requests without an `x-api-key` header, and test it.
