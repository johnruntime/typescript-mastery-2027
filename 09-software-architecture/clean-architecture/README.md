# Clean and hexagonal architecture

[Previous](../dependency-injection/README.md) · [Module](../README.md) · [Next](../domain-driven-design/README.md)

Both styles keep business rules apart from delivery and storage. **Hexagonal** architecture describes it as *ports* (interfaces the application defines) and *adapters* (implementations). **Clean** architecture describes it as layers whose dependencies point inwards.

```mermaid
flowchart LR
  subgraph Driving
    H[HTTP] ; J[job] ; T[test]
  end
  Driving --> A[application and domain]
  A --> P[ports]
  P -.implemented by.-> D[(database)]
  P -.implemented by.-> E[payment API]
```

Separate concerns by asking why code changes: a new web framework should not change pricing rules.

The cost is more files and mapping. It pays off for long-lived systems with real rules.

The code is the [clean architecture lesson](../../07-backend-development/clean-architecture/README.md) from module 07.

## Code

- [domain](../../07-backend-development/clean-architecture/demo/src/domain/order.ts)
- [use case](../../07-backend-development/clean-architecture/demo/src/application/pay-order.ts)
- [adapter](../../07-backend-development/clean-architecture/demo/src/adapters/memory-orders.ts)

## Exercise

Add a command-line driving adapter for the same use case.
