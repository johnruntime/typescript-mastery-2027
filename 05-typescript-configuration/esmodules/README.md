# ES modules

[Previous](../compiler-options/README.md) · [Module](../README.md) · [Next](../commonjs/README.md)

Use ES modules for new projects: set `"type": "module"` in `package.json` and `module: nodenext`.

| File | Treated as |
|------|-----------|
| `.ts`, `.js` | decided by the nearest `package.json` `type` |
| `.mts`, `.mjs` | ES module |
| `.cts`, `.cjs` | CommonJS |

ES modules have no `__dirname`; use `import.meta.dirname`. Relative imports include the extension. Write `./math.ts` when running source directly (with `rewriteRelativeImportExtensions` if you also emit), or `./math.js` in the traditional compile-first setup.

Run it: `node example.ts`

## Exercise

Read a file next to your module using `import.meta.dirname`.

[Solution](../../solutions/05-typescript-configuration/esmodules.ts)
