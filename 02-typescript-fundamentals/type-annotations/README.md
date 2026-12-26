# Annotations and inference

[Previous](../compiler-configuration/README.md) · [Module](../README.md) · [Next](../primitive-types/README.md)

An annotation states a type. Inference works it out from the code.

```ts
let count = 0;            // inferred: number
const label = "Total";    // inferred: "Total" (const cannot change)
function double(n: number) { return n * 2; } // return inferred: number
```

```mermaid
flowchart LR
  V["value or return statement"] --> I[Inferred type] --> U[Checked everywhere it is used]
```

## When to annotate

- Function parameters: yes.
- Exported function return types: usually, as a contract.
- Variables with an initial value: usually not.
- Empty arrays and variables assigned later: yes.

Types are erased at runtime. An annotation never converts or validates a value.

Run it: `node example.ts`

## Exercise

Write `average(values: number[])` with an explicit return type that returns `undefined` for an empty list.

[Solution](../../solutions/02-typescript-fundamentals/type-annotations.ts)
