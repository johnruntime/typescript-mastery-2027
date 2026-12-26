# Unions, narrowing and assertions

[Previous](../enums/README.md) · [Module](../README.md) · [Next](../literal-types/README.md)

`string | number` is a value that is one or the other. Before using something specific to one member, **narrow** it.

```mermaid
flowchart TB
  A["string | number"] --> B{"typeof value === 'string'"}
  B -->|yes| S[string]
  B -->|no| N[number]
```

Narrowing tools: `typeof`, `instanceof`, `in`, `===`, truthiness and `Array.isArray`.

## Type assertions

`value as Type` tells the compiler to trust you. It performs **no runtime check** and can hide real bugs. Prefer narrowing. `value!` similarly claims a value is not null.

`satisfies` checks a value against a type while keeping its more precise inferred type.

Run it: `node example.ts`

## Exercise

Write `formatId(id: string | number)`: uppercase strings, pad numbers to six digits.

[Solution](../../solutions/02-typescript-fundamentals/union-types.ts)
