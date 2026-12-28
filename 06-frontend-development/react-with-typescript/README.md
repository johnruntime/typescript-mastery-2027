# React with TypeScript

[Module](../README.md) · [Next](../component-props/README.md)

Components are functions that take props and return UI. Files containing JSX end in `.tsx`, and `tsconfig.json` uses `"jsx": "react-jsx"`.

Let inference work: the return type of a component rarely needs annotating.

## Children and events

```tsx
function Card({ children }: { children: ReactNode }) { return <section>{children}</section>; }

const onChange = (event: ChangeEvent<HTMLInputElement>) => setValue(event.target.value);
```

`ReactNode` covers anything React can render. Inline handlers get the event type automatically; name the type only when you define the handler separately.

## Composition

Pass components and elements as props or children instead of adding many boolean flags.

## Code

- [src/main.tsx](../demo/src/main.tsx)
- [src/App.tsx](../demo/src/App.tsx)

## Exercise

Add a `Card` component with a title and children, and use it on the tasks page.
