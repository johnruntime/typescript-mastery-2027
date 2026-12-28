# End-to-end type safety

[Previous](../api-contracts/README.md) · [Module](../README.md) · [Next](../error-handling/README.md)

```mermaid
flowchart LR
  DB[(database)] -->|row schema| S[server] -->|output schema| N[network] -->|parsed again| C[client] --> UI
```

A change to the contract then produces compile errors everywhere it matters.

| Approach | Fits |
|----------|------|
| Shared schemas, as here | one TypeScript repository |
| [tRPC](https://trpc.io/) | TypeScript client and server released together |
| OpenAPI with generated clients | public APIs and other languages |

Sharing types alone is not safety: without runtime checks, an old client and a new server can disagree silently. Share contracts, not server internals or secrets.

## Code

- [src/client.ts](../demo/src/client.ts)
- [src/server.ts](../demo/src/server.ts)
- [src/rows.ts](../demo/src/rows.ts)

## Exercise

Use the contract from a React form and show validation messages.
