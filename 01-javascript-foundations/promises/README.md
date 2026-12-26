# Promises and error handling

[Previous](../prototypes/README.md) · [Module](../README.md) · [Next](../async-await/README.md)

A promise represents a result that arrives later.

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> fulfilled: resolve
  pending --> rejected: reject or throw
```

Once settled, a promise never changes. `then` returns a new promise, so calls chain. One `catch` handles failures from earlier steps.

## Combinators

| Method | Settles when |
|--------|--------------|
| `Promise.all` | all fulfil, or the first rejects |
| `Promise.allSettled` | all finish, whatever the result |
| `Promise.race` | the first settles |
| `Promise.any` | the first fulfils |

A rejected `Promise.all` does not cancel the other operations.

## Errors

Throw `Error` objects, not strings, so you keep a stack trace. Pass `{ cause }` when wrapping an error.

Run it: `node example.js`

## Exercises

1. Write `delay(ms, value)`.
2. Write `withTimeout(promise, ms)` that rejects if the promise is too slow, and clears its timer.

[Solutions](../../solutions/01-javascript-foundations/promises.js)
