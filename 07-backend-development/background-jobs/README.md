# Background jobs and BullMQ

[Previous](../redis/README.md) · [Module](../README.md) · [Next](../websockets/README.md)

Move slow or unreliable work, such as email, out of the request.

```mermaid
flowchart LR
  API -->|add job| Q[(Redis queue)] --> W[worker] --> E[email service]
  W -.->|failure: retry with backoff| Q
```

- Jobs can run **more than once**, so make handlers idempotent.
- Retry with increasing delays, and keep failed jobs for inspection.
- Run workers as separate processes and close them on shutdown.
- Saving to a database and adding a job are two operations. If losing the job matters, use an *outbox* table written in the same transaction.

BullMQ 6 removed the old repeatable-job API in favour of job schedulers; see the [migration guide](https://docs.bullmq.io/guide/migrations/migrate-from-v5-to-v6).

| Need | Consider |
|------|----------|
| Jobs within one application | BullMQ |
| Events read by many independent services | a message broker such as RabbitMQ or Kafka |

## Code

- [jobs.ts](../redis/demo/src/jobs.ts)
- [tests](../redis/demo/test/redis.test.ts)

## Exercise

Add a nightly job with `upsertJobScheduler`.
