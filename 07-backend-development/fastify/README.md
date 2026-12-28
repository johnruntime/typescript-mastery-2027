# Fastify

[Previous](../express/README.md) · [Module](../README.md) · [Next](../middleware/README.md)

Fastify has structured logging built in, a plugin system with encapsulation, and `inject` for testing without a network.

It can validate with JSON Schema and serialise responses quickly from a schema. The demo parses with Zod to share rules with the Express version. Type providers can connect schemas to handler types.

**Choose it** for schema-driven APIs and when you want structure from plugins. Both frameworks here pass the same [contract test](../demo/test/contract.ts).

## Code

- [src/fastify/app.ts](../demo/src/fastify/app.ts)
- [src/fastify/server.ts](../demo/src/fastify/server.ts)
- [test/fastify.test.ts](../demo/test/fastify.test.ts)

## Exercise

Move the task routes into a plugin and register it under `/v1`.
