# Literal types

[Previous](../union-types/README.md) · [Module](../README.md)

A literal type is one exact value, such as `"GET"`, `200` or `true`. Unions of literals describe allowed choices.

```ts
type Method = "GET" | "POST";
let a = "GET";   // string
const b = "GET"; // "GET"
const config = { method: "GET" } as const; // method: "GET", read-only
```

Object properties widen to `string` unless you use `as const` or give the object a type.

## Exhaustiveness

Assigning the leftover value to `never` makes the compiler report any case you forget.

Run it: `node example.ts`

## Exercise

Model traffic light colours and write `next(light)` with an exhaustive `switch`.

[Solution](../../solutions/02-typescript-fundamentals/literal-types.ts)
