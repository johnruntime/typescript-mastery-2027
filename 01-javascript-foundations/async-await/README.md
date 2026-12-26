# Async and await

[Previous](../promises/README.md) · [Module](../README.md) · [Next](../event-loop/README.md)

An `async` function always returns a promise. `await` pauses that function, not the whole program.

## Sequential or concurrent

```js
const a = await load(1); // waits
const b = await load(2); // starts only afterwards

const [c, d] = await Promise.all([load(1), load(2)]); // both start now
```

Run independent work concurrently. Keep it sequential when one step needs the previous result.

## Errors

Use `try`/`catch` where you can act on the failure. Write `return await` inside `try`, otherwise the rejection skips your `catch`.

## Common bug

`array.forEach(async ...)` does not wait. Use `for...of` or `Promise.all` with `map`.

Run it: `node example.js`

## Exercises

1. Write `retry(task, attempts)` that rethrows the last error.
2. Write `mapSeries(items, fn)` that runs one item at a time.

[Solutions](../../solutions/01-javascript-foundations/async-await.js)
