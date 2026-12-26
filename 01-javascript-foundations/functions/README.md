# Functions

[Previous](../variables-and-data-types/README.md) · [Module](../README.md) · [Next](../arrays-and-objects/README.md)

A function is a value: you can store it, pass it and return it.

## Three ways to write one

```js
function add(a, b) { return a + b; }        // declaration, hoisted
const sub = function (a, b) { return a - b; }; // expression
const mul = (a, b) => a * b;                 // arrow
```

Arrow functions have no `this` or `arguments` of their own and cannot be used with `new`. See [this](../this-keyword/README.md).

## Parameters

- Defaults apply when the argument is `undefined`, not when it is `null`.
- Rest parameters (`...values`) collect the remaining arguments into an array.

## Higher-order functions

A function that takes or returns a function. `map`, `filter` and event handlers all work this way.

## Real-world use

Validation rules, request middleware and UI event handlers are functions passed to other functions.

Run it: `node example.js`

## Exercises

1. Write `sum(...numbers)`, returning 0 for no arguments.
2. Write `once(fn)` that calls `fn` only the first time and then returns the saved result.

[Solutions](../../solutions/01-javascript-foundations/functions.js)
