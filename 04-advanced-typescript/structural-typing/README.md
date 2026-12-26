# Structural and branded types

[Previous](../variance/README.md) · [Module](../README.md) · [Next](../declaration-files/README.md)

TypeScript compares shapes, not names. Two types with the same members are interchangeable, so a `UserId` and an `OrderId` that are both strings can be mixed up.

A **brand** adds a type-only marker that separates them. Create branded values in one validating function.

```mermaid
flowchart LR
  S[string] -->|"parseUserId validates"| U[UserId]
  U --> F["getUser(id: UserId)"]
  S -.->|rejected| F
```

Run it: `node example.ts`

## Exercise

Create a `Cents` brand that only accepts non-negative integers.

[Solution](../../solutions/04-advanced-typescript/structural-typing.ts)
