# Variables and data types

[Module](../README.md) · [Next: Functions](../functions/README.md)

## Declaring variables

Use `const` by default and `let` when you must reassign. Avoid `var`: it ignores block scope.

`const` stops reassignment of the name. It does not freeze the object the name points to.

## Primitive and reference types

JavaScript has seven primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol` and `null`. Everything else is an object, including arrays and functions.

| | Primitive | Object |
|---|---|---|
| Copying | copies the value | copies the reference |
| `===` compares | values | identity |
| Can be mutated | no | yes |

```mermaid
flowchart LR
  a["a = 5"] --> v1["5"]
  b["b = a"] --> v2["5 (separate)"]
  x["x"] --> o["{ n: 1 }"]
  y["y = x"] --> o
```

## Hoisting

Declarations are registered before code runs. A `var` starts as `undefined`. `let` and `const` cannot be read before their line (the *temporal dead zone*). Function declarations are usable anywhere in their scope.

## Traps to know

- `typeof null` is `"object"`.
- `0.1 + 0.2 !== 0.3` because numbers are binary floating point. Store money as integer cents.
- Prefer `===` over `==`, which converts types first.

Run it: `node example.js`

## Why this matters for TypeScript

TypeScript's `string`, `number` and `null` types describe exactly these runtime values.

## Exercises

1. Write `describe(value)` that returns `"null"`, `"array"` or the `typeof` result.
2. Write `addCents(a, b)` that adds two decimal prices without rounding errors.

[Solutions](../../solutions/01-javascript-foundations/variables-and-data-types.js)
