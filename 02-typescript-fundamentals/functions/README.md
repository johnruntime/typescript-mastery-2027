# Function types

[Previous](../objects/README.md) · [Module](../README.md) · [Next](../interfaces/README.md)

```ts
type Formatter = (value: number, currency?: string) => string;

function join(separator = ",", ...parts: string[]): string {
  return parts.join(separator);
}
```

- Optional parameters come after required ones.
- A function type gives parameter types to the callbacks you assign to it.
- A callback typed to return `void` may return a value, which is ignored.

## Overloads

Overloads describe several call shapes for one implementation. Prefer a union parameter when the return type is the same.

Run it: `node example.ts`

## Exercise

Write `apply(values, fn)` that accepts a callback typed `(value: number) => number`.

[Solution](../../solutions/02-typescript-fundamentals/functions.ts)
