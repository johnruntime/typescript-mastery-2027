# Decorators

[Previous](../module-resolution/README.md) · [Module](../README.md) · [Next](../type-level-programming/README.md)

A decorator is a function applied with `@` to a class or class member. TypeScript 5.0 and later support the **standard** (TC39) design without any flag.

`experimentalDecorators` enables the older, incompatible design that some frameworks, including NestJS and Angular's earlier APIs, were built on. Follow your framework's documentation.

Decorators are not erasable syntax, so Node cannot run them directly. Compile with `tsc` first.

```bash
npm run demo:decorators
```

See [demo/logged.ts](demo/logged.ts).

Run it: `node example.ts`

## Exercise

Write a `timed` wrapper that records that a call happened even when it throws.

[Solution](../../solutions/04-advanced-typescript/decorators.ts)
