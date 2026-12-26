# Indexed access types

[Previous](../keyof-and-typeof/README.md) · [Module](../README.md) · [Next](../mapped-types/README.md)

`T["prop"]` looks up the type of a property. `T[number]` gives the element type of an array or tuple.

```ts
type Order = { id: string; lines: { sku: string; qty: number }[] };
type Line = Order["lines"][number];
```

Use it when you need part of a type, especially from a library that does not export it by name.

Run it: `node example.ts`

## Exercise

From a `const` list of currencies, derive the type and write a guard.

[Solution](../../solutions/03-intermediate-typescript/indexed-access-types.ts)
