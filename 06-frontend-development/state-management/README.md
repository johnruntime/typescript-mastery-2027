# State management

[Previous](../context-api/README.md) · [Module](../README.md) · [Next](../forms-and-validation/README.md)

| Kind of state | Choose |
|---------------|--------|
| Used by one component | `useState` or `useReducer` |
| Shared client state, little ceremony | Zustand |
| Large app with strict update rules and devtools | Redux Toolkit |
| Data owned by a server | TanStack Query |

Most "global state" is really server data. Start local and move up only when you need to.

With Redux, derive `RootState` and `AppDispatch` from the store so they cannot drift. Zustand needs `create<State>()(...)` for correct inference.

## Code

- [src/features/tasks/store.ts](../demo/src/features/tasks/store.ts)
- [src/features/tasks/slice.ts](../demo/src/features/tasks/slice.ts)

## Exercise

Add a `removed` reducer to the slice and test it.
