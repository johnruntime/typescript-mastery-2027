# Arrays and objects

[Previous](../functions/README.md) · [Module](../README.md) · [Next](../scope-and-closures/README.md)

Objects group values by key. Arrays hold ordered lists.

## Destructuring

```js
const { name, role = "member" } = user;
const [first, ...others] = list;
```

## Spread and rest

`...` spreads values into a new array or object, or collects the rest. Spread makes a **shallow** copy: nested objects are still shared. Use `structuredClone` for a deep copy of plain data.

## Array methods

| Method | Returns | Mutates |
|--------|---------|---------|
| `map` | new array, same length | no |
| `filter` | matching items | no |
| `find` | first match or `undefined` | no |
| `reduce` | one accumulated value | no |
| `toSorted` | sorted copy | no |
| `sort` | the same array, sorted | yes |

## Real-world use

UI state is usually updated by creating a new object, so changes are easy to detect.

Run it: `node example.js`

## Exercises

1. Write `rename(user, name)` that returns a new user and leaves the original unchanged.
2. Write `groupByStatus(tasks)` returning an object of arrays keyed by status.

[Solutions](../../solutions/01-javascript-foundations/arrays-and-objects.js)
