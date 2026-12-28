# Forms and validation

[Previous](../state-management/README.md) · [Module](../README.md) · [Next](../api-integration/README.md)

Define one schema and derive the type from it with `z.infer`. `zodResolver` connects it to React Hook Form, so rules and types cannot disagree.

Client validation helps users. It does not protect your server, which must validate again.

Schemas with transforms have different input and output types; see `z.input` and `z.output`.

## Code

- [src/features/tasks/schema.ts](../demo/src/features/tasks/schema.ts)
- [src/features/tasks/TaskForm.tsx](../demo/src/features/tasks/TaskForm.tsx)

## Exercise

Add an optional due date that cannot be in the past.
