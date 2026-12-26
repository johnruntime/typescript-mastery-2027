# Enums and their alternative

[Previous](../type-aliases/README.md) · [Module](../README.md) · [Next](../union-types/README.md)

An enum names a set of constants.

```ts
enum Direction { Up, Down }           // numbers: 0, 1
enum Status { Open = "open", Done = "done" }
```

Unlike most TypeScript syntax, an enum **creates JavaScript code**. It cannot simply be erased, so Node's built-in type stripping rejects it, as does the `erasableSyntaxOnly` option used in this repository.

## Alternative: a const object

```ts
const Status = { Open: "open", Done: "done" } as const;
type Status = (typeof Status)[keyof typeof Status]; // "open" | "done"
```

It is plain JavaScript and accepts the literal values. You will still meet enums in existing codebases.

Run it: `node example.ts`

## Exercise

Create a `Role` const object and `canEdit(role)`.

[Solution](../../solutions/02-typescript-fundamentals/enums.ts)
