# Discriminated unions

[Previous](../type-guards/README.md) · [Module](../README.md) · [Next](../generics/README.md)

Give every member of a union a shared literal property. Checking it narrows the whole object.

```ts
type Request =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };
```

This makes impossible states unrepresentable: you cannot have data and an error message at once.

## Real-world use

Request state in user interfaces, payment status, domain events and Redux-style actions.

```mermaid
stateDiagram-v2
  loading --> success
  loading --> error
  error --> loading: retry
```

Run it: `node example.ts`

## Exercise

Model circle and rectangle shapes and compute `area`.

[Solution](../../solutions/03-intermediate-typescript/discriminated-unions.ts)
