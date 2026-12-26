# Recursive types

[Previous](../infer-keyword/README.md) · [Module](../README.md) · [Next](../variance/README.md)

A type may refer to itself, which describes nested data.

```ts
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type DeepReadonly<T> = T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;
```

The compiler limits instantiation depth. Always give recursive conditional types a clear stopping case.

Run it: `node example.ts`

## Exercise

Type a JSON value and count its string leaves.

[Solution](../../solutions/04-advanced-typescript/recursive-types.ts)
