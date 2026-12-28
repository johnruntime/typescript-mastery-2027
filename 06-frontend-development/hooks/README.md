# Hooks

[Previous](../component-props/README.md) · [Module](../README.md) · [Next](../context-api/README.md)

| Hook | Typing note |
|------|-------------|
| `useState` | inferred; write `useState<Task[]>([])` for empty values |
| `useRef` | `useRef<HTMLInputElement>(null)`, then check `.current` |
| `useEffect` | return a cleanup function, never a promise |
| `useContext` | see [Context](../context-api/README.md) |

Effects synchronise with something outside React, such as a timer or subscription. Do not use an effect to compute a value you can calculate while rendering.

A **custom hook** is a function starting with `use` that calls hooks. `useDebounce<T>` keeps the value's type.

## Code

- [src/hooks/useDebounce.ts](../demo/src/hooks/useDebounce.ts)
- [src/features/tasks/TasksPage.tsx](../demo/src/features/tasks/TasksPage.tsx)

## Exercise

Write `useLocalStorage(key, initial, isValid)` that validates what it reads.
