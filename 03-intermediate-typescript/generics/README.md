# Generics

[Previous](../discriminated-unions/README.md) · [Module](../README.md) · [Next](../utility-types/README.md)

A generic keeps the relationship between input and output types.

```mermaid
flowchart LR
  I["first(numbers: number[])"] --> T["T = number"] --> O["number | undefined"]
```

```ts
function first<T>(items: T[]): T | undefined          // function
interface Box<T> { value: T }                          // interface
class Queue<T> {}                                      // class
function longest<T extends { length: number }>(a: T, b: T): T // constraint
type Page<T = string> = { items: T[] };                // default
```

Let TypeScript infer the type arguments. Add a type parameter only when it links two or more places; a parameter used once is usually unnecessary.

Run it: `node example.ts`

## Exercise

Write `pluck(items, key)` returning the values of one property.

[Solution](../../solutions/03-intermediate-typescript/generics.ts)
