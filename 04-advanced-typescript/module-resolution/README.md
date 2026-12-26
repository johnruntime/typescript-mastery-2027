# Module resolution

[Previous](../declaration-files/README.md) · [Module](../README.md) · [Next](../decorators/README.md)

Resolution turns an import string into a file. Choose the setting that matches what runs your code.

| Runtime | `module` / `moduleResolution` |
|---------|------------------------------|
| Node.js | `nodenext` |
| Bundler (Vite, webpack) | `preserve` or `esnext` with `bundler` |

- Relative ESM imports in Node need the file extension.
- `package.json` `"exports"` controls what a package exposes; `"imports"` defines private `#` aliases.
- `paths` in `tsconfig.json` only affects type checking. It does not rewrite imports in output.
- `npx tsc --traceResolution` explains each decision.

This folder has its own `package.json` with a `#lib/*` alias.

Run it: `node example.ts`

## Exercise

Add a second alias to a small project and confirm both `tsc --noEmit` and `node` resolve it.

[Solution](../../solutions/04-advanced-typescript/module-resolution.ts)
