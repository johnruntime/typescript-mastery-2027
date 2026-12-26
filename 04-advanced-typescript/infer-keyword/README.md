# The infer keyword

[Previous](../advanced-generics/README.md) · [Module](../README.md) · [Next](../recursive-types/README.md)

`infer` declares a type variable inside the `extends` clause of a conditional type and captures what matched.

```ts
type Return<F> = F extends (...args: never[]) => infer R ? R : never;
type Head<T> = T extends [infer H, ...unknown[]] ? H : never;
type Num<S> = S extends `${infer N extends number}` ? N : never;
```

`infer X extends C` constrains the captured type. With overloaded functions, only the last signature is used.

## Real-world use

Reading route parameters from a path string, so handlers know which keys exist.

Run it: `node example.ts`

## Exercise

Write `Last<T>` for tuples.

[Solution](../../solutions/04-advanced-typescript/infer-keyword.ts)
