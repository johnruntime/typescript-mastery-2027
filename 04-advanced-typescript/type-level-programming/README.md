# Type-level programming

[Previous](../decorators/README.md) · [Module](../README.md) · [Next](../compiler-api/README.md)

Conditional types choose, mapped types loop over keys, and recursion repeats. With these you can compute types.

Test your types: an `Equal` helper plus `Expect` fails the build when a result is wrong.

Use this in libraries where it removes real mistakes. In application code, a simpler type that a teammate can read is usually better.

Run it: `node example.ts`

## Exercise

Write `Length<T>` and `Reverse<T>` for tuples, with type tests.

[Solution](../../solutions/04-advanced-typescript/type-level-programming.ts)
