# Load balancing and reverse proxies

[Previous](../system-design-fundamentals/README.md) · [Module](../README.md) · [Next](../api-gateway/README.md)

A **reverse proxy** receives requests for servers behind it: TLS, compression, routing. A **load balancer** spreads them across healthy instances.

```mermaid
flowchart LR
  C[clients] --> L[load balancer] --> A[app 1] & B[app 2] & D[app 3]
```

| Strategy | Notes |
|----------|-------|
| Round robin | equal servers, similar requests |
| Least connections | request durations vary |
| Consistent hashing | the same key should reach the same node |

Layer 4 balancers route connections; layer 7 balancers understand HTTP. Keep sessions outside the app so any instance can serve anyone. Use health checks, drain connections before stopping an instance, and make the balancer itself redundant.

## Code

- [balancing.ts](../demo/src/balancing.ts)

## Exercise

Add a least-connections strategy and test it.
