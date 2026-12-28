# Clean architecture

[Previous](../nestjs/README.md) · [Module](../README.md)

Keep business rules independent of frameworks and databases. Dependencies point inwards.

```mermaid
flowchart LR
  H[HTTP and jobs] --> A[use cases] --> D[domain rules]
  P[database and payment adapters] --> A
```

The use case declares interfaces (**ports**) for what it needs; **adapters** implement them. Tests pass simple fakes, with no server or database.

This is worth it when rules are rich and long-lived. For a small CRUD service it can be more structure than the problem needs.

The demo is not safe against two simultaneous payments of one order: the idempotency key protects the charge, and a real repository must also update the status conditionally.

## Code

- [domain](../clean-architecture/demo/src/domain/order.ts)
- [use case](../clean-architecture/demo/src/application/pay-order.ts)
- [adapter](../clean-architecture/demo/src/adapters/memory-orders.ts)
- [tests](../clean-architecture/demo/test/pay-order.test.ts)

## Exercise

Write a PostgreSQL adapter whose update only succeeds while the order is pending.
