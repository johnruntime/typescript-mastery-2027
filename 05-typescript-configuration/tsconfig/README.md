# tsconfig.json

[Module](../README.md) · [Next](../strict-mode/README.md)

`tsconfig.json` tells the compiler which files belong to a project and how to check and emit them.

| Key | Purpose |
|-----|---------|
| `compilerOptions` | behaviour |
| `include`, `exclude`, `files` | which files |
| `extends` | inherit a base configuration |
| `references` | depend on other projects |

`exclude` only filters what `include` finds. An excluded file that is imported is still checked.

## Changes in TypeScript 6 and 7

Defaults are stricter (`strict` is on, `types` is empty) and several old settings are gone, including `baseUrl`, `outFile`, `target: es5` and `moduleResolution: node10`. See [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/).

## Path aliases

```json
{ "compilerOptions": { "paths": { "@app/*": ["./src/*"] } } }
```

`paths` affects type checking only. The runtime or bundler must understand the alias too. In Node, prefer `package.json` `imports`.

`npx tsc --showConfig` prints the final merged settings.

Run it: `node example.ts`

## Exercise

Create a `tsconfig.base.json`, extend it from two folders and compare `--showConfig` output.

[Solution](../../solutions/05-typescript-configuration/tsconfig.ts)
