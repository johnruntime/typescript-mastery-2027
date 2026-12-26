# Narrowing

[Module](../README.md) · [Next](../type-guards/README.md)

TypeScript follows your code and refines a type after each check. This is **control flow analysis**.

```mermaid
flowchart TB
  A["string | Date | null"] --> B{"value === null"}
  B -->|yes| N[null]
  B -->|no| C{"typeof value === 'string'"}
  C -->|yes| S[string]
  C -->|no| D[Date]
```

| Check | Narrows by |
|-------|-----------|
| `typeof x === "number"` | primitive type |
| `x instanceof Date` | constructor |
| `"id" in x` | property presence |
| `x === "a"`, `x !== null` | equality |
| `if (x)` | truthiness (also rejects `0` and `""`) |

Returning early removes a case from the rest of the function.

Run it: `node example.ts`

## Exercise

Write `size(x: string | unknown[] | Set<unknown> | null)` returning a count.

[Solution](../../solutions/03-intermediate-typescript/narrowing.ts)
