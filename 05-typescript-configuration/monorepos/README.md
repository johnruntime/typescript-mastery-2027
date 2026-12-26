# Workspaces and monorepos

[Previous](../bundlers/README.md) · [Module](../README.md) · [Next](../linting-and-formatting/README.md)

A monorepo keeps several packages in one repository. **Workspaces** link them locally; **project references** let `tsc -b` build them in order and skip unchanged ones.

```mermaid
flowchart LR
  app["@demo/app"] --> core["@demo/core"]
```

| Manager | Workspace list | Local dependency |
|---------|----------------|------------------|
| npm | `"workspaces"` in `package.json` | `"*"` |
| pnpm | `pnpm-workspace.yaml` | `"workspace:*"` |

pnpm stores packages once and stops you importing undeclared dependencies. npm comes with Node. Use one manager per repository and commit its lock file.

Start with one package. Split when parts really are reused or released separately.

```bash
npm run demo:workspace
```

See the [demo](demo/package.json).

Run it: `node example.ts`

## Exercise

Add a third package that both others use.

[Solution](../../solutions/05-typescript-configuration/monorepos.ts)
