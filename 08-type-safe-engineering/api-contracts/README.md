# API contracts

[Previous](../zod/README.md) · [Module](../README.md) · [Next](../end-to-end-typesafety/README.md)

A contract states each route's method, path, input and output. The server derives handler types from it, and the client derives call types.

- Validate requests on the server.
- Validate responses on the client, because deployments can differ in version.
- Parse server output too, so internal fields are not leaked by accident.
- Represent dates, big integers and money explicitly; JSON has no types for them.

The demo uses `POST` for both routes to stay small. A real REST API would use `GET /users/:id`.

The server contains one type assertion where TypeScript cannot link a route name to its handler type. The input has already been validated by that route's schema.

## Code

- [src/contract.ts](../demo/src/contract.ts)
- [src/server.ts](../demo/src/server.ts)

## Exercise

Add an `updateUser` route and watch the compiler ask for a handler.
