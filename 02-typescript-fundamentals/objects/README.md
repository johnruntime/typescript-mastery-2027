# Object types

[Previous](../arrays-and-tuples/README.md) · [Module](../README.md) · [Next](../functions/README.md)

```ts
type User = {
  readonly id: number;
  name: string;
  nickname?: string;
};
```

- `?` means the property may be absent.
- `readonly` blocks assignment through this type. It is shallow and only checked at compile time.

## Structural typing

A value fits a type if it has the required properties; names of types do not matter. Object literals get an extra **excess property check**, which catches typos.

## Index signatures

Use `Record<string, number>` for dictionaries with unknown keys.

Run it: `node example.ts`

## Exercise

Model a `Book` with a read-only ISBN and optional subtitle, then write `title(book)` that joins them.

[Solution](../../solutions/02-typescript-fundamentals/objects.ts)
