# API integration

[Previous](../forms-and-validation/README.md) · [Module](../README.md) · [Next](../routing/README.md)

`response.json()` returns `any`. Treat it as `unknown` and parse it with a schema.

- `fetch` does not reject on HTTP errors; check `response.ok`.
- Model loading, error and success states. TanStack Query does this and caches results.
- Pass the fetch function in, so tests need no network.

The Vite demo has no backend, so it shows the error message and still lets you add tasks locally.

## Code

- [src/features/tasks/api.ts](../demo/src/features/tasks/api.ts)

## Exercise

Add `createTask` using `POST` and `useMutation`, then invalidate the `tasks` query.
