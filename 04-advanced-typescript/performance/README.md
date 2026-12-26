# Type checking performance

[Previous](../compiler-api/README.md) · [Module](../README.md)

TypeScript 7's native compiler is much faster than earlier releases, but expensive types still cost time, especially in the editor.

## Measure first

```bash
npx tsc --noEmit --extendedDiagnostics
npx tsc --noEmit --generateTrace trace-out
```

## Usual fixes

- Prefer `interface extends` to large intersections.
- Avoid huge unions, including combinations from template literal types.
- Annotate exported return types.
- Name intermediate types so results can be reused.
- Write tail-recursive conditional types.
- Split large repositories with project references.

Official guide: [Performance](https://github.com/microsoft/TypeScript/wiki/Performance).

Run it: `node example.ts`

## Exercise

Run `--extendedDiagnostics` on this repository and record the check time and type count.

[Solution](../../solutions/04-advanced-typescript/performance.ts)
