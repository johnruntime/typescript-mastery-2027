# keyof and typeof

[Previous](../utility-types/README.md) · [Module](../README.md) · [Next](../indexed-access-types/README.md)

- `keyof T` is the union of property names of `T`.
- In a type position, `typeof value` is the type of an existing value.

Together they let one object be the single source of truth.

```ts
const routes = { home: "/", users: "/users" } as const;
type RouteName = keyof typeof routes; // "home" | "users"
```

Run it: `node example.ts`

## Exercise

Write a type-safe `get(obj, key)`.

[Solution](../../solutions/03-intermediate-typescript/keyof-and-typeof.ts)
