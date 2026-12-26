# Prototypes, classes and inheritance

[Previous](../this-keyword/README.md) · [Module](../README.md) · [Next](../promises/README.md)

## Prototype chain

Every ordinary object links to a prototype. A missing property is looked up along that chain until `null`.

```mermaid
flowchart LR
  d["dog"] --> D["Dog.prototype"] --> A["Animal.prototype"] --> O["Object.prototype"] --> N["null"]
```

## Classes

`class` is clearer syntax over prototypes. Methods live once on the prototype and are shared by all instances. `#field` is truly private at runtime, unlike TypeScript's `private`, which is checked only at compile time.

## Inheritance or composition

Use `extends` for a real "is a" relationship. Otherwise pass collaborators in (composition), which is easier to change and test.

Run it: `node example.js`

## Exercises

1. Write `Shape` with `Circle` and `Square` subclasses that implement `area()`.
2. Write a `Stack` with a private array and `push`, `pop`, `size`.

[Solutions](../../solutions/01-javascript-foundations/prototypes.js)
