# Conditional types

[Previous](../mapped-types/README.md) · [Module](../README.md) · [Next](../template-literal-types/README.md)

`A extends B ? X : Y` picks a type based on assignability.

```ts
type ElementOf<T> = T extends readonly (infer E)[] ? E : T;
```

`infer` captures part of the matched type.

## Distribution

When the checked type is a bare type parameter and you pass a union, the condition runs for each member. `ToArray<string | number>` becomes `string[] | number[]`. Wrap both sides in `[ ]` to prevent this.

Run it: `node example.ts`

## Exercise

Write `Unwrap<T>` that extracts the value of a `Promise`, and use it.

[Solution](../../solutions/03-intermediate-typescript/conditional-types.ts)
