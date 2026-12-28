# Component props

[Previous](../react-with-typescript/README.md) · [Module](../README.md) · [Next](../hooks/README.md)

## Extend native elements

```tsx
type ButtonProps = ComponentProps<"button"> & { variant?: "primary" | "plain" };
```

This keeps `onClick`, `disabled`, `aria-*` and, in React 19, `ref`.

## Generic components

`List<T>` infers `T` from `items`, so the render callback is fully typed.

## Exclusive props

Use a discriminated union when some props only make sense together:

```ts
type Props = { kind: "link"; href: string } | { kind: "button"; onClick: () => void };
```

## Code

- [src/shared/Button.tsx](../demo/src/shared/Button.tsx)
- [src/shared/List.tsx](../demo/src/shared/List.tsx)

## Exercise

Write a generic `Select<T>` with `options`, `getLabel` and `onChange(value: T)`.
