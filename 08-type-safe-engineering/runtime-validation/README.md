# Runtime validation

[Module](../README.md) · [Next](../zod/README.md)

TypeScript types are removed before the program runs. An annotation on outside data checks nothing:

```ts
const user = JSON.parse(text) as User; // a promise nobody verified
```

```mermaid
flowchart LR
  subgraph Outside
    H[HTTP bodies] ; E[environment] ; D[database rows] ; F[files and queues]
  end
  Outside --> V{validate} -->|valid| A[typed application]
  V -->|invalid| R[reject with a clear error]
```

Validate once at each boundary, then pass typed values inward. Validate environment variables at startup so a bad deployment fails immediately.

## Code

- [src/env.ts](../demo/src/env.ts)
- [src/rows.ts](../demo/src/rows.ts)

## Exercise

Validate a JSON configuration file read from disk.
