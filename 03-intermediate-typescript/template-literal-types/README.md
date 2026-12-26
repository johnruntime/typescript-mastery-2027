# Template literal types

[Previous](../conditional-types/README.md) · [Module](../README.md) · [Next](../modules-and-namespaces/README.md)

Build string types from other types.

```ts
type Size = "sm" | "lg";
type Color = "red" | "blue";
type ClassName = `${Color}-${Size}`;  // 4 combinations
type Route = `/users/${number}`;
```

`Uppercase`, `Lowercase`, `Capitalize` and `Uncapitalize` change case. Very large unions of combinations slow the compiler.

Run it: `node example.ts`

## Exercise

Type CSS lengths such as `12px` or `2rem`.

[Solution](../../solutions/03-intermediate-typescript/template-literal-types.ts)
