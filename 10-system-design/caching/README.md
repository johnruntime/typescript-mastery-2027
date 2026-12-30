# Caching and CDNs

[Previous](../api-gateway/README.md) · [Module](../README.md) · [Next](../database-scaling/README.md)

```mermaid
flowchart LR
  B[browser cache] --> C[CDN edge] --> A[app] --> R[(Redis)] --> D[(database)]
```

| Pattern | Writes go | Risk |
|---------|-----------|------|
| Cache-aside | to the database, then invalidate | brief staleness |
| Write-through | to cache and database | slower writes |
| Write-behind | to cache first | data loss |

A **CDN** serves static and cacheable content from locations near users. Control it with `Cache-Control`; put a content hash in file names so they can be cached for a long time. Never let a shared cache store a private response.

Ask how stale each value may be. Guard popular keys against stampedes, and check what happens to the database if the cache is empty. See the tested [cache-aside code](../../07-backend-development/redis/demo/src/cache.ts).

## Exercise

Decide a caching policy for a product page: price, stock, description and images.
