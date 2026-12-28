# Performance

[Previous](../routing/README.md) · [Module](../README.md) · [Next](../accessibility/README.md)

1. Measure with React DevTools Profiler before changing anything.
2. Split rarely used screens with `lazy` and `Suspense`.
3. Keep state close to where it is used.
4. `useDeferredValue` keeps typing responsive while a large list updates.
5. Give list items stable keys.

The [React Compiler](https://react.dev/learn/react-compiler) can add memoisation automatically. Add `useMemo` and `useCallback` by hand only when a measurement calls for it.

## Code

- [src/App.tsx](../demo/src/App.tsx)
- [src/features/tasks/TasksPage.tsx](../demo/src/features/tasks/TasksPage.tsx)

## Exercise

Render 5,000 tasks, profile typing, and try one improvement.
