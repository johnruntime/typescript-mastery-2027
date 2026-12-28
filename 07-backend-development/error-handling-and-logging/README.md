# Errors and logging

[Previous](../validation/README.md) · [Module](../README.md) · [Next](../authentication/README.md)

Separate **expected** errors (not found, invalid input) from **unexpected** ones (bugs, lost connections).

- Map errors to responses in one place.
- Never send stack traces or internal messages to clients.
- Log unexpected errors with the original error object.

**Structured logs** are JSON records you can search. Include a request id, method, path, status and duration. Never log passwords, tokens or full request bodies.

The demo uses [pino](https://getpino.io/).

## Code

- [src/errors.ts](../demo/src/errors.ts)
- [src/express/middleware.ts](../demo/src/express/middleware.ts)

## Exercise

Add the request id to error responses so a user can quote it.
