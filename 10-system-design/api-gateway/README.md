# API gateways

[Previous](../load-balancing/README.md) · [Module](../README.md) · [Next](../caching/README.md)

A gateway is the entry point to several services. It can route, authenticate, rate limit, and record metrics.

```mermaid
flowchart LR
  C[client] --> G[gateway] --> U[users] & O[orders] & P[payments]
```

Keep business rules out of it, or it becomes a monolith every team must change. Services still authorise for themselves. A **backend for frontend** is a gateway shaped for one kind of client.

## Rate limiting

A **token bucket** permits short bursts and a steady average. Limit by user or key, not only by IP. Answer 429 with `Retry-After`. Several instances need a shared store, as in the [Redis lesson](../../07-backend-development/redis/README.md).

## Code

- [resilience.ts](../demo/src/resilience.ts)

## Exercise

Keep one bucket per API key and remove idle ones.
