# Interfaces

[Previous](../functions/README.md) · [Module](../README.md) · [Next](../type-aliases/README.md)

An interface names the shape of an object.

```ts
interface Entity { id: number }
interface Product extends Entity { name: string; price: number }
```

A class can promise to satisfy one with `implements`. This checks the class and adds nothing at runtime.

## Declaration merging

Two interfaces with the same name in the same scope merge. Libraries use this so you can extend their types. It can surprise you in application code.

Run it: `node example.ts`

## Exercise

Define `Repository` with `add` and `find`, then implement it in memory.

[Solution](../../solutions/02-typescript-fundamentals/interfaces.ts)
