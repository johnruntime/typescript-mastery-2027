# Type guards and assertion functions

[Previous](../narrowing/README.md) · [Module](../README.md) · [Next](../discriminated-unions/README.md)

A **type predicate** is a function whose return type teaches the compiler something.

```ts
function isUser(value: unknown): value is User
function assertUser(value: unknown): asserts value is User
```

The first returns a boolean. The second returns normally only if the value is valid, and throws otherwise.

**The compiler does not verify that your check is correct.** A wrong predicate is as dangerous as `as`. Test guards, or generate them from a schema (module 08).

For simple callbacks such as `filter((x) => x !== undefined)`, TypeScript infers the predicate itself.

Run it: `node example.ts`

## Exercise

Write a guard `isStringArray(value: unknown)`.

[Solution](../../solutions/03-intermediate-typescript/type-guards.ts)
