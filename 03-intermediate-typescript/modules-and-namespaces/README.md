# Modules and namespaces

[Previous](../template-literal-types/README.md) · [Module](../README.md)

Use ES modules to organise code. Mark type-only imports so they are removed cleanly:

```ts
import type { User } from "./types.ts";
import { save, type Options } from "./store.ts";
```

With `verbatimModuleSyntax`, imports without `type` are kept in the output, so this distinction is required.

## Namespaces

`namespace` is an older TypeScript-only way to group code. A namespace with values generates JavaScript and is rejected by `erasableSyntaxOnly`. You will mainly see namespaces in declaration files. Prefer modules.

Run it: `node example.ts`

## Exercise

Put a `Todo` type and `complete(todo)` in one module and import them with `import type` where possible.

[Solution](../../solutions/03-intermediate-typescript/modules-and-namespaces.ts)
