# Context API

[Previous](../hooks/README.md) · [Module](../README.md) · [Next](../state-management/README.md)

Create the context with `null` as the default and expose a hook that throws when the provider is missing. Consumers then get a non-null type without assertions.

React 19 lets you render the context itself as the provider: `<ThemeContext value={...}>`.

Every consumer re-renders when the value changes. Context suits theme, locale and the signed-in user; it is not a full state manager.

## Code

- [src/theme/ThemeContext.tsx](../demo/src/theme/ThemeContext.tsx)

## Exercise

Add an `AuthContext` whose user is a discriminated union of guest and member.
