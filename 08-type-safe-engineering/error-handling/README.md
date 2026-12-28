# Type-safe error handling

[Previous](../end-to-end-typesafety/README.md) · [Module](../README.md) · [Next](../branded-types/README.md)

A thrown error is invisible in a function's type. Returning a discriminated union makes expected failures visible:

```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
```

Use results for outcomes the caller should handle, such as "not found" or "network down". Keep exceptions for bugs and conditions nothing nearby can handle.

In `catch`, the value is `unknown`; narrow it with `instanceof Error`.

## Code

- [src/result.ts](../demo/src/result.ts)
- [src/client.ts](../demo/src/client.ts)

## Exercise

Add a `retryable(failure)` function that handles every `ApiFailure` kind exhaustively.
