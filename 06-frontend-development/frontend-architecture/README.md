# Frontend architecture

[Previous](../accessibility/README.md) · [Module](../README.md) · [Next](../nextjs/README.md)

Group code by feature, and keep shared pieces free of feature knowledge.

```text
src/
  App.tsx            providers and routes
  features/tasks/    schema, api, state, components
  shared/            generic components
  hooks/             generic hooks
  theme/             theme context
```

```mermaid
flowchart TB
  App --> F[features] --> S[shared and hooks]
  F --> A[api] --> V[schema validation] --> N[network]
```

Dependencies point one way: `shared` never imports from `features`.

## Code

- [src/App.tsx](../demo/src/App.tsx)

## Exercise

Add a `projects` feature without importing from `tasks` internals.
