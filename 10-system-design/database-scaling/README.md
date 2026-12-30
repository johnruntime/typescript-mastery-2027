# Database scaling

[Previous](../caching/README.md) · [Module](../README.md) · [Next](../distributed-systems/README.md)

Try in this order: better queries and indexes, connection pooling, caching, a bigger server, read replicas, partitioning, and only then sharding.

## Replication

A primary takes writes and replicas copy it. Replicas can lag, so a user may not see their own change: read it from the primary for a while. Failover must avoid two primaries. Replication is not a backup.

## Sharding

Split rows across databases by a **shard key**. A good key spreads load and keeps related data together. Cross-shard joins and transactions become hard, and changing the key is expensive.

## SQL or NoSQL

| Choose | When |
|--------|------|
| Relational | relationships, constraints, transactions, flexible queries |
| Document | data read and written as one unit |
| Key-value | lookup by key at very high rates |
| Wide-column | huge write volumes with known queries |
| Search index | full-text search, as a copy of the data |

## Code

- [balancing.ts](../demo/src/balancing.ts)

## Exercise

Pick a shard key for a chat service and explain which query becomes harder.
