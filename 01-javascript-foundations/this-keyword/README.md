# The `this` keyword

[Previous](../scope-and-closures/README.md) · [Module](../README.md) · [Next](../prototypes/README.md)

For ordinary functions, `this` is set by **how the function is called**.

| Call | `this` is |
|------|-----------|
| `obj.method()` | `obj` |
| `fn()` in a module or strict mode | `undefined` |
| `new Fn()` | the new object |
| `fn.call(x)`, `fn.apply(x)`, `fn.bind(x)` | `x` |
| arrow function | `this` of the surrounding code |

## Common bug

Passing `obj.method` as a callback loses the object. Fix it with `obj.method.bind(obj)` or `() => obj.method()`.

Run it: `node example.js`

## Why this matters for TypeScript

TypeScript can type `this` and report many of these mistakes, but the runtime rules stay the same.

## Exercises

1. Fix a detached `timer.describe` callback in two ways.
2. Write `borrow(method, target, ...args)` that runs a method with a chosen `this`.

[Solutions](../../solutions/01-javascript-foundations/this-keyword.js)
