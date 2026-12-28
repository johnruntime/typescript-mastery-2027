# Redis

[Previous](../mongodb/README.md) · [Module](../README.md) · [Next](../background-jobs/README.md)

Redis keeps data in memory. It is used for caching, shared rate limits, sessions and queues. Treat cached data as disposable.

## Cache-aside

```mermaid
flowchart LR
  R[request] --> C{in cache?}
  C -->|yes| A[return]
  C -->|no| D[(database)] --> S[store with TTL] --> A
```

- Always set a time limit, and delete the key when the source changes.
- A **stampede** happens when a popular key expires and many requests reload it together.
- Cached JSON is external input: validate it.
- A queue needs `maxmemory-policy noeviction`; a pure cache usually evicts. Use separate instances if you need both.

## Run it

```bash
cd 07-backend-development/redis/demo
docker compose up -d && npm install && npm run check
```

## Code

- [cache.ts](../redis/demo/src/cache.ts)
- [rate-limit.ts](../redis/demo/src/rate-limit.ts)
- [tests](../redis/demo/test/redis.test.ts)

## Exercise

Add a sliding-window limiter and compare its behaviour at window edges.
