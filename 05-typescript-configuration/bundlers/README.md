# Build tools and bundlers

[Previous](../commonjs/README.md) · [Module](../README.md) · [Next](../monorepos/README.md)

A bundler combines modules into files for delivery. Tools such as esbuild and Vite **remove types without checking them**.

```mermaid
flowchart LR
  S[.ts] --> B[bundler or transpiler] --> O[output]
  S --> T["tsc --noEmit"] --> E[type errors]
```

So always run both:

```bash
tsc --noEmit && esbuild src/main.ts --bundle --platform=node --format=esm --outfile=dist/main.js
```

| Project | Common choice |
|---------|---------------|
| Node service | `tsc`, or run source with type stripping |
| Web application | the framework's tool, often Vite |
| Library | `tsc` with declarations, or a bundler plus `tsc` for types |

With a bundler, set `moduleResolution: bundler` and `isolatedModules: true`.

The example uses `node:module` `stripTypeScriptTypes` to show type removal. Node marks that function **experimental**, so do not build production tooling on it.

Run it: `node example.ts`

## Exercise

Introduce a type error, bundle anyway, and note which command catches it.

[Solution](../../solutions/05-typescript-configuration/bundlers.ts)
