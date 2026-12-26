# Strict mode

[Previous](../tsconfig/README.md) · [Module](../README.md) · [Next](../compiler-options/README.md)

`strict` enables a family of checks, including `noImplicitAny` and `strictNullChecks`.

| Flag | Catches | Cost |
|------|---------|------|
| `noImplicitAny` (in `strict`) | parameters with unknown types | more annotations |
| `strictNullChecks` (in `strict`) | using `null` or `undefined` | explicit handling |
| `noUncheckedIndexedAccess` (extra) | missing array items and keys | extra checks in loops |
| `exactOptionalPropertyTypes` (extra) | writing `undefined` to an optional property | some libraries need adjustments |

Use all four for new projects. For an old codebase, enable one at a time.

Run it: `node example.ts`

## Exercise

Write `last(items)` that satisfies `noUncheckedIndexedAccess` without `!`.

[Solution](../../solutions/05-typescript-configuration/strict-mode.ts)
