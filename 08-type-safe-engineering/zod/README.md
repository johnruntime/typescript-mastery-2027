# Zod

[Previous](../runtime-validation/README.md) · [Module](../README.md) · [Next](../api-contracts/README.md)

A schema checks a value and gives you its type.

```ts
const userSchema = z.object({ name: z.string().min(1) });
type User = z.infer<typeof userSchema>;
```

| Method | On failure |
|--------|-----------|
| `parse` | throws `ZodError` |
| `safeParse` | returns `{ success: false, error }` |

- `z.object` strips unknown keys; `z.strictObject` rejects them.
- `z.coerce` converts first. Be careful: any non-empty string coerces to `true`, so use `z.stringbool` for flags.
- `transform` changes the output, so `z.input` and `z.output` can differ.

Other validators follow the [Standard Schema](https://standardschema.dev/) interface, which lets libraries accept any of them. See the [Zod documentation](https://zod.dev/).

## Code

- [src/env.ts](../demo/src/env.ts)
- [src/rows.ts](../demo/src/rows.ts)
- [test/type-safety.test.ts](../demo/test/type-safety.test.ts)

## Exercise

Model a discriminated union of payment events with `z.discriminatedUnion`.
