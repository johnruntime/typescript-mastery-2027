# Event-driven architecture

[Previous](../domain-driven-design/README.md) · [Module](../README.md) · [Next](../microservices/README.md)

A publisher announces what happened; consumers react independently.

```mermaid
sequenceDiagram
  Orders->>DB: save order and outbox row (one transaction)
  Relay->>DB: read unsent rows
  Relay->>Broker: publish OrderPlaced
  Broker->>Email: deliver (maybe more than once)
  Email->>Email: skip if already handled
```

- Assume **at-least-once** delivery and make consumers idempotent.
- Ordering is usually guaranteed only within a partition or queue, if at all.
- Send repeatedly failing messages to a dead-letter queue and watch it.
- Version event shapes; old consumers will exist.
- The *outbox* avoids saving data but losing the event.

The demo is in memory and handles one delivery at a time. A real consumer must record handled ids in durable storage, ideally in the same transaction as its effect.

## Code

- [event bus](../demo/src/events/bus.ts)
- [tests](../demo/test/architecture.test.ts)

## Exercise

Add an `outbox` array and a `relay` function that survives a failed publish.
