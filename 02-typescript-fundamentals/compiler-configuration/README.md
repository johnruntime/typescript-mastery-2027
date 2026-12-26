# Compiler and tsconfig.json

[Previous](../installation/README.md) · [Module](../README.md) · [Next](../type-annotations/README.md)

`tsc` reads `tsconfig.json`, type checks the included files and, unless told not to, writes JavaScript.

```mermaid
flowchart LR
  T[tsconfig.json] --> C[tsc]
  S[.ts files] --> C
  C --> D[Errors]
  C --> J[.js files]
```

Type errors do not stop emit by default. Set `noEmitOnError` if they should.

## A good start for Node.js

```json
{
  "compilerOptions": {
    "target": "es2024",
    "module": "nodenext",
    "rootDir": "src",
    "outDir": "dist",
    "types": ["node"],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "sourceMap": true
  },
  "include": ["src"]
}
```

| Option | Purpose |
|--------|---------|
| `strict` | the main safety checks, on by default since TypeScript 6 |
| `target` | which JavaScript version to emit |
| `module` | how imports and exports are treated |
| `rootDir`, `outDir` | where source lives and output goes |
| `types` | which global type packages to include |

Running `tsc file.ts` with file names ignores `tsconfig.json`, so TypeScript 6 and later report an error if one is present. Run `tsc` or `tsc -p <folder>` instead.

Official reference: [TSConfig](https://www.typescriptlang.org/tsconfig/). Module 05 goes deeper.

## Exercise

Create a project with `src/index.ts`, compile it to `dist/`, and run the output. Then turn `noEmitOnError` on and introduce a type error.
