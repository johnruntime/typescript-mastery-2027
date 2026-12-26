# ES modules

[Previous](../event-loop/README.md) · [Module](../README.md)

A module is a file with its own scope. It shares only what it exports.

```js
export const TAX = 0.1;
export default function total(price) { return price * (1 + TAX); }

import total, { TAX } from "./math.js";
```

## Rules

- Modules run in strict mode and are evaluated once.
- Imports are live, read-only views of the exported bindings.
- In Node.js, set `"type": "module"` in `package.json` (or use `.mjs`), and include the file extension in relative imports.
- `await import("./file.js")` loads a module when needed.
- CommonJS (`require`, `module.exports`) is the older Node.js system. You will meet it in existing code.

Run it: `node example.js`

## Exercise

Create a `cart.js` module with a private total and exported `add` and `getTotal` functions.

[Solution](../../solutions/01-javascript-foundations/cart.js)
