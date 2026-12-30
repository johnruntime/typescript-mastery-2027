# Domain-driven design

[Previous](../clean-architecture/README.md) · [Module](../README.md) · [Next](../event-driven-architecture/README.md)

Domain-driven design builds the model around the language of the business.

| Term | Meaning |
|------|---------|
| Ubiquitous language | code uses the same words as domain experts |
| Value object | defined by its values, immutable (`Money`) |
| Entity | has identity over time (`Order`) |
| Aggregate | a group changed only through its root, saved in one transaction |
| Domain event | something that happened |
| Bounded context | a boundary within which each word has one meaning |

```mermaid
flowchart LR
  Sales["Sales: Product = price"] --- Stock["Warehouse: Product = shelf and weight"]
```

Domain boundaries are the most useful idea here: they decide where modules, and perhaps services, should split. Refer to other aggregates by id. Simple data-entry screens do not need tactical patterns.

## Code

- [value object](../demo/src/ddd/money.ts)
- [aggregate](../demo/src/ddd/order.ts)

## Exercise

Add `removeLine` and keep the rules for placed orders.
