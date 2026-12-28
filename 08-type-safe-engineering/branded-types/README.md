# Branded types

[Previous](../error-handling/README.md) · [Module](../README.md) · [Next](../schema-driven-development/README.md)

A brand stops values with the same primitive type from being mixed. With Zod, parsing is the only ordinary way to get one:

```ts
const userIdSchema = z.string().regex(/^u_/).brand<"UserId">();
```

The brand exists only for the compiler. See also [structural typing](../../04-advanced-typescript/structural-typing/README.md).

Brand values that are dangerous to confuse: identifiers, money, verified email addresses and sanitised text.

## Code

- [src/ids.ts](../demo/src/ids.ts)
- [test/type-safety.test.ts](../demo/test/type-safety.test.ts)

## Exercise

Add an `Email` brand that only a parser can create.
