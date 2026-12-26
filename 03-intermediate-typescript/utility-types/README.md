# Utility types

[Previous](../generics/README.md) · [Module](../README.md) · [Next](../keyof-and-typeof/README.md)

Built-in types that derive new types from existing ones.

| Utility | Result |
|---------|--------|
| `Partial<T>`, `Required<T>` | all properties optional / required |
| `Readonly<T>` | properties cannot be assigned (shallow) |
| `Pick<T, K>`, `Omit<T, K>` | keep / drop properties |
| `Record<K, V>` | object with keys `K` |
| `Exclude<U, X>`, `Extract<U, X>` | filter a union |
| `NonNullable<T>` | remove `null` and `undefined` |
| `Parameters<F>`, `ReturnType<F>` | parts of a function type |
| `Awaited<T>` | value inside a promise |
| `NoInfer<T>` | stop a position from influencing inference |

`Omit` accepts keys that do not exist, so a typo goes unnoticed. Applied to a union, `Pick` and `Omit` keep only the shared shape.

## Real-world use

Derive create and update payloads from one model so they cannot drift apart.

Run it: `node example.ts`

## Exercise

Create `PublicUser` without `passwordHash` and a function that strips it at runtime too.

[Solution](../../solutions/03-intermediate-typescript/utility-types.ts)
