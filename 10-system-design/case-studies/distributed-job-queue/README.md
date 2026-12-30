# Case study: Distributed job queue

[Previous](../multi-tenant-saas/README.md) · [Case studies](../README.md) · [Next](../authentication-platform/README.md)

## Problem

Run background work on many machines, without losing jobs when a machine fails.

## Functional requirements

- Add a job, now or later.
- Workers claim, complete or fail jobs.
- Retry with backoff, then set aside in a dead-letter list.
- Out of scope: workflows with dependencies, strict ordering.

## Non-functional requirements

- An accepted job is not lost.
- Delivery is at least once, so handlers must be safe to repeat.
- Jobs normally start within a few seconds.

## Capacity estimate

Assume 100 million jobs a day, 2 seconds each, 1 KB of data, kept for 7 days.

| Measure | Value |
|---|---|
| Arrival rate | about 1,157 a second, 5,800 at a 5x peak |
| Jobs running at once (rate x duration) | about 2,300 on average, 11,600 at peak |
| Stored job data | about 700 GB, before indexes and copies |

## High-level design

Producers write jobs to a durable store. A worker claims one for a limited time, called a lease, and renews it while working. Each claim gets a new number, so a slow worker whose lease has passed cannot finish the job.

## Database schema

```sql
CREATE TABLE jobs (
  id uuid PRIMARY KEY, queue text NOT NULL, payload jsonb NOT NULL, status text NOT NULL,
  attempts int NOT NULL DEFAULT 0, run_at timestamptz NOT NULL DEFAULT now(),
  lease_until timestamptz, token bigint NOT NULL DEFAULT 0, dedupe_key text UNIQUE
);
CREATE INDEX jobs_ready ON jobs (queue, run_at) WHERE status = 'ready';
CREATE INDEX jobs_leased ON jobs (queue, lease_until) WHERE status = 'leased';
```

Workers claim with `SELECT ... FOR UPDATE SKIP LOCKED`, so they do not wait for each other. At this volume, measure it first, or use a dedicated broker.

## API contracts

| Request | Response |
|---|---|
| `POST /queues/:name/jobs` | `201 { id }` |
| `POST /queues/:name/claim` | `200 { id, token, payload }` or `204` |
| `POST /jobs/:id/heartbeat` with token | `204` |
| `POST /jobs/:id/complete` with token | `204`, or `409` if the token is old |
| `POST /jobs/:id/fail` with token | `204` |

## Architecture and flow

```mermaid
stateDiagram-v2
  [*] --> ready
  ready --> leased: claim
  leased --> done: complete
  leased --> ready: fail or lease expired
  leased --> dead: no attempts left
  done --> [*]
```

## Scaling

Separate queues by type and priority, partition storage by queue, claim in small batches and scale workers by the age of the oldest ready job. Delete finished jobs by dropping old partitions.

## Failure scenarios

| Failure | Response |
|---|---|
| Worker crashes | the lease expires and the job is claimed again |
| Slow worker finishes late | its old token is refused |
| Work done but completion lost | it runs again, so use an idempotency key in the handler |
| Job always fails | dead-letter list and an alert |
| Store unavailable | producers retry, or use an outbox |

## Security

Authenticate producers and workers, limit who can use each queue, validate payloads before running them, limit their size and keep secrets out of them. The token stops stale updates here, not stale writes in other systems.

## TypeScript implementation

- [job-queue.ts](../demo/src/job-queue.ts) and [tests](../demo/test/job-queue.test.ts)

Leases, fencing tokens, backoff and dead letters. It has no delayed scheduling, heartbeat or storage.
