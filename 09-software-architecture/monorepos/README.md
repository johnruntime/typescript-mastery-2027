# Architecture in a monorepo

[Previous](../microservices/README.md) · [Module](../README.md)

Repository layout and deployment are separate choices: a monorepo can hold a monolith or many services.

```text
apps/       web, api, worker     (deployable)
packages/   domain, contracts    (shared, no app imports)
```

- Apps depend on packages, never the reverse.
- Export a small public surface with `package.json` `exports`.
- Put shared contracts in their own package.
- Avoid a `utils` package that everything depends on.

Set-up details are in [workspaces and monorepos](../../05-typescript-configuration/monorepos/README.md).

## Code

- [workspace demo](../../05-typescript-configuration/monorepos/demo/package.json)

## Exercise

Plan packages for the task manager, API and shared contract.
