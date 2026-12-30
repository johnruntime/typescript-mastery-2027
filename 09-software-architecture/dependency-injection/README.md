# Dependency injection

[Previous](../design-patterns/README.md) · [Module](../README.md) · [Next](../clean-architecture/README.md)

Dependency injection means a part receives what it needs instead of creating it.

```ts
function makePayOrder(orders: Orders, payments: Payments) { /* ... */ }
```

Wire everything in one **composition root** at startup. Tests pass fakes.

Start with constructor or function arguments. A container helps when the object graph is large; [NestJS](../../07-backend-development/nestjs/README.md) includes one. Interfaces disappear at runtime, so containers need classes, strings or tokens as keys.

## Code

- [container](../demo/src/patterns/container.ts)
- [use case with ports](../../07-backend-development/clean-architecture/demo/src/application/pay-order.ts)

## Exercise

Write a composition root for the pay-order use case with in-memory adapters.
