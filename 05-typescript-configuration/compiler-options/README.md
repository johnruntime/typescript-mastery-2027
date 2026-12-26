# Compiler options

[Previous](../strict-mode/README.md) · [Module](../README.md) · [Next](../esmodules/README.md)

| Option | Effect |
|--------|--------|
| `target` | newest syntax allowed in output |
| `lib` | which built-in APIs are declared |
| `module` | module format rules |
| `moduleResolution` | how imports are found |
| `sourceMap` | map errors and breakpoints back to `.ts` |
| `declaration` | emit `.d.ts` for library users |
| `declarationMap` | jump from types to source |
| `isolatedDeclarations` | require explicit exported types, so other tools can emit declarations |
| `verbatimModuleSyntax` | keep imports exactly unless marked `type` |
| `noEmit` | check only |

`lib` does not add features at runtime. It only says they exist.

Run Node with `--enable-source-maps` to see TypeScript lines in stack traces.

Applications usually need source maps. Published libraries also need declarations.

Run it: `node example.ts`

## Exercise

Compile a file with `declaration` and `sourceMap` on and inspect every output file.

[Solution](../../solutions/05-typescript-configuration/compiler-options.ts)
