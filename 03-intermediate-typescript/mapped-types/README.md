# Mapped types

[Previous](../indexed-access-types/README.md) · [Module](../README.md) · [Next](../conditional-types/README.md)

A mapped type loops over keys to build a new object type.

```ts
type Flags<T> = { [K in keyof T]: boolean };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };   // remove readonly
type Concrete<T> = { [K in keyof T]-?: T[K] };          // remove ?
type Getters<T> = { [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K] };
```

The `as` clause renames keys; mapping a key to `never` removes it.

## Real-world use

Form error objects, permission flags and generated client methods.

Run it: `node example.ts`

## Exercise

Write `Nullable<T>` that allows `null` for every property.

[Solution](../../solutions/03-intermediate-typescript/mapped-types.ts)
