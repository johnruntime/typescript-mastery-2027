# Compiler API

[Previous](../type-level-programming/README.md) · [Module](../README.md) · [Next](../performance/README.md)

The Compiler API lets a program parse and check TypeScript: for linters, code generators and migration tools.

```mermaid
flowchart LR
  S[source text] --> P[parser] --> A[syntax tree] --> C[type checker]
  A --> T[your tool]
  C --> T
```

## Version matters

- **TypeScript 7.1** introduces a new API with entry points such as `typescript/sync`, `typescript/async` and `typescript/ast`. Its documentation was still under review at release. See [Announcing TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/).
- **TypeScript 6.x and earlier** use the classic `import ts from "typescript"` API, which much existing tooling relies on. It is not compatible with the new one.

The runnable demo here uses the **classic 6.x API**, installed separately so it does not replace the course compiler.

```bash
npm run demo:compiler
```

See [demo/walk.ts](demo/walk.ts).

Run it: `node example.ts`

## Exercise

Extend the demo to list the names of exported functions.

[Solution](../../solutions/04-advanced-typescript/compiler-api.ts)
