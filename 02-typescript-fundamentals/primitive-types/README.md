# Primitive and special types

[Previous](../type-annotations/README.md) · [Module](../README.md) · [Next](../arrays-and-tuples/README.md)

Use lowercase `string`, `number`, `boolean`, `bigint` and `symbol`, not the wrapper types `String` or `Number`.

## null and undefined

With `strictNullChecks` (part of `strict`) they are separate types. You must handle them before use. `??` supplies a fallback only for `null` or `undefined`, and `?.` stops if the left side is missing.

## any, unknown, never, void

| Type | Meaning | Use |
|------|---------|-----|
| `any` | checking is off | avoid; it spreads silently |
| `unknown` | some value, not yet checked | data from outside |
| `never` | no possible value | functions that always throw, exhaustive checks |
| `void` | ignore the return value | callbacks and side effects |

Run it: `node example.ts`

## Exercises

1. Write `toLength(value: unknown)`: the length of a string, otherwise 0.
2. Write `fail(message: string): never`.

[Solutions](../../solutions/02-typescript-fundamentals/primitive-types.ts)
