# Type aliases and intersections

[Previous](../interfaces/README.md) · [Module](../README.md) · [Next](../enums/README.md)

A type alias names **any** type: a primitive, union, tuple, function or object.

```ts
type Id = string | number;
type Timestamped = { createdAt: Date };
type Post = { title: string } & Timestamped; // intersection: has both
```

## interface or type?

| Need | Choose |
|------|--------|
| Object shape that others may extend | `interface` |
| Union, tuple or function type | `type` |
| Either works | follow the project's convention |

Intersecting incompatible properties, such as `{ a: string } & { a: number }`, makes that property `never`. `interface extends` reports the conflict instead.

Run it: `node example.ts`

## Exercise

Build an `Audited<T>`-style type by intersecting a `User` with `{ updatedBy: string }`.

[Solution](../../solutions/02-typescript-fundamentals/type-aliases.ts)
