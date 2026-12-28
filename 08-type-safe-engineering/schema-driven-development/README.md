# Schema-driven development

[Previous](../branded-types/README.md) · [Module](../README.md)

Write the schema first, then derive types, validation, tests and documentation from it.

`z.toJSONSchema` produces JSON Schema, which OpenAPI tools understand. Choose `io: "input"` or `"output"` when transforms make them differ. Some Zod features have no JSON Schema equivalent.

## Changing a schema safely

1. Add new fields as optional.
2. Deploy readers that accept both shapes.
3. Start writing the new field.
4. Make it required once old data and clients are gone.

## Code

- [src/contract.ts](../demo/src/contract.ts)
- [test/type-safety.test.ts](../demo/test/type-safety.test.ts)

## Exercise

Generate JSON Schema for every contract route and save it to a file.
