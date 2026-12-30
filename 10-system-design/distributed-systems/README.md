# Distributed systems

[Previous](../database-scaling/README.md) · [Module](../README.md) · [Next](../message-queues/README.md)

Over a network, a call can succeed, fail, or **time out without telling you which**.

## Consistency

During a network partition a system must choose between answering with possibly stale data and refusing. Without partitions there is still a trade between latency and consistency. Choose per operation: a like count may lag; a bank balance may not.

## Surviving failure

- **Timeouts** on every remote call.
- **Retries** with exponential backoff and jitter, only for safe or idempotent operations, and at one layer.
- **Idempotency keys** so a repeated request acts once.
- **Circuit breakers** to stop hammering a failing dependency.
- **Bulkheads** and load shedding to stop one failure taking everything.

```mermaid
stateDiagram-v2
  closed --> open: too many failures
  open --> halfOpen: after cool-down
  halfOpen --> closed: probe succeeds
  halfOpen --> open: probe fails
```

## Transactions across services

Two-phase commit blocks when its coordinator fails. Prefer a **saga**: local steps with compensating actions.

The demo keeps idempotency results in memory forever. Production needs a durable, shared store with expiry.

## Code

- [resilience.ts](../demo/src/resilience.ts)
- [tests](../demo/test/system.test.ts)

## Exercise

Combine `retry` and `circuitBreaker`, and explain which should wrap which.
