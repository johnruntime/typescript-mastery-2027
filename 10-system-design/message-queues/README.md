# Message queues and brokers

[Previous](../distributed-systems/README.md) · [Module](../README.md) · [Next](../observability/README.md)

A queue absorbs bursts and lets parts fail independently.

| | Work queue | Log |
|---|---|---|
| Example | BullMQ, RabbitMQ queues | Kafka |
| After reading | message is removed | retained for a time |
| Use | tasks for workers | many consumers, replay |

```mermaid
flowchart LR
  P[producer] --> T[(topic)] --> A[billing group] & B[search group]
```

Expect duplicates. Order is usually per queue or partition. Watch queue depth and the age of the oldest message, and decide what to do when producers outrun consumers. See [event-driven architecture](../../09-software-architecture/event-driven-architecture/README.md).

## Exercise

Choose between a work queue and a log for receipts, analytics and search indexing.
