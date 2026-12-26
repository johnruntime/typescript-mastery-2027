# ESLint and Prettier

[Previous](../monorepos/README.md) · [Module](../README.md)

The compiler checks types. **ESLint** finds risky patterns. **Prettier** formats. Let each do one job.

## TypeScript 7 compatibility

At the time of writing (December 2026), typescript-eslint requires TypeScript below 6.1, so installing it beside TypeScript 7 fails. Options:

1. Keep linting in a separate folder with TypeScript 6. This repository does that in `tools/lint`.
2. Use npm aliases to install TypeScript 7 for `tsc` and the TypeScript 6 API for tools, as described in the [TypeScript 7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/).

Check the [supported versions](https://typescript-eslint.io/users/dependency-versions) before choosing; this is likely to change.

```bash
npm run lint
npm run format:check
```

Useful rules: no explicit `any`, no `@ts-ignore`, and, with type information enabled, no floating promises.

Run it: `node example.ts`

## Exercise

Add a file with an `any` and confirm that `npm run lint` rejects it.

[Solution](../../solutions/05-typescript-configuration/linting-and-formatting.ts)
