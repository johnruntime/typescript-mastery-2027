# CommonJS

[Previous](../esmodules/README.md) · [Module](../README.md) · [Next](../bundlers/README.md)

CommonJS uses `require` and `module.exports`. Much existing code and tooling still does.

- ES modules can `import` CommonJS; `module.exports` becomes the default export.
- Current Node versions can `require()` an ES module that has no top-level `await`.
- In TypeScript, `.cts` files are CommonJS.

Migrate gradually: set `"type": "module"`, rename remaining CommonJS files to `.cjs`, then convert them one at a time.

Run it: `node example.ts`

## Exercise

Load the same CommonJS file with `import()` and find where the exports are.

[Solution](../../solutions/05-typescript-configuration/commonjs.ts)
