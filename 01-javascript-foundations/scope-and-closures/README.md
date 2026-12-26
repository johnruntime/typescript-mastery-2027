# Scope and closures

[Previous](../arrays-and-objects/README.md) · [Module](../README.md) · [Next](../this-keyword/README.md)

## Scope

Scope decides where a name is visible. JavaScript has module, function and block scope. Inner scopes can read outer names, not the reverse. Scope is *lexical*: it depends on where code is written, not where it is called.

## Closures

A function keeps access to the variables around its definition, even after the outer function has returned.

```mermaid
flowchart TB
  M["makeCounter() has returned"] -.-> E["kept environment: count"]
  F["increment function"] --> E
```

## Real-world use

Private state, function factories, event handlers and React hooks rely on closures.

## Common bug

A closure captures the variable, not a snapshot. `var` in a loop creates one shared variable; `let` creates one per iteration.

Run it: `node example.js`

## Exercises

1. Write `makeAccount(balance)` with `deposit` and `getBalance`, keeping the balance private.
2. Write `memoize(fn)` for one-argument functions.

[Solutions](../../solutions/01-javascript-foundations/scope-and-closures.js)
