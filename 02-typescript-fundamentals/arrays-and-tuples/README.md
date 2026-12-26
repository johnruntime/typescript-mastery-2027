# Arrays and tuples

[Previous](../primitive-types/README.md) · [Module](../README.md) · [Next](../objects/README.md)

`number[]` (or `Array<number>`) holds any number of items of one type. A **tuple** fixes the position and type of each item.

```ts
const scores: number[] = [90, 85];
const point: [x: number, y: number] = [3, 4];
const fixed: readonly string[] = ["a"]; // no push
```

With `noUncheckedIndexedAccess`, `scores[10]` has type `number | undefined`, which matches what happens at runtime.

Use an object instead of a tuple when positions would be hard to remember.

Run it: `node example.ts`

## Exercise

Write `minMax(values)` returning `[min, max]`, or `undefined` when empty.

[Solution](../../solutions/02-typescript-fundamentals/arrays-and-tuples.ts)
