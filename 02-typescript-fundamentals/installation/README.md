# Installation and first program

[Module](../README.md) · [Next: Compiler configuration](../compiler-configuration/README.md)

## Install per project

```bash
mkdir hello-ts && cd hello-ts
npm init -y
npm pkg set type=module
npm install -D typescript @types/node
npx tsc --version
```

Installing per project keeps everyone on the same compiler version.

## First program

Save as `hello.ts`:

```ts
const name: string = "TypeScript";
console.log(`Hello, ${name}`);
```

## Two ways to run it

| Command | What happens |
|---------|--------------|
| `npx tsc --init` then `npx tsc` | type checks and emits `.js` files |
| `node hello.ts` | Node.js 22.18+ strips the types and runs, **without checking them** |

So use `tsc --noEmit` to check and `node` to run. Node only strips syntax that can be erased, and needs file extensions in relative imports. See the [Node.js TypeScript guide](https://nodejs.org/en/learn/typescript/run-natively).

You can also try code in the [TypeScript Playground](https://www.typescriptlang.org/play/).

Run it: `node example.ts`

## Exercise

Write `greet(name: string): string`, check it with `tsc`, then pass a number and read the error.

[Solution](../../solutions/02-typescript-fundamentals/installation.ts)
