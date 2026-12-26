# Advanced generics

[Module](../README.md) · [Next](../infer-keyword/README.md)

## const type parameters

`<const T>` infers literal types without the caller writing `as const`.

## NoInfer

Mark a position that should be checked against `T` but not used to infer it.

## Accumulating types

A builder can return a wider type after each call, so the compiler tracks what has been set.

```mermaid
flowchart LR
  A["Builder<{}>"] -->|set host| B["Builder<{host}>"] -->|set port| C["Builder<{host, port}>"]
```

## Real-world use

Route definitions, query builders and configuration objects.

Run it: `node example.ts`

## Exercise

Write `defineRoutes` that keeps each path as a literal type.

[Solution](../../solutions/04-advanced-typescript/advanced-generics.ts)
