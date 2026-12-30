# Case study: URL shortener

[Case studies](../README.md) · [Next](../realtime-chat/README.md)

## Problem

Turn long links into short ones and redirect visitors quickly.

## Functional requirements

- Create a short code for a URL, with optional expiry.
- Redirect a code to its URL.
- Out of scope: custom domains, detailed analytics.

## Non-functional requirements

- Redirect p99 under 100 ms at the service.
- 99.99% availability for redirects; creation may be lower.
- Stored links are not lost. New links work immediately.

## Capacity estimate

Assume 1 million new links and 100 million redirects a day, 500 bytes per link, kept 5 years.

| Measure | Value |
|---|---|
| Writes | about 12 per second |
| Reads | about 1,160 per second, 3,500 at a 3x peak |
| Storage | about 0.9 TB before replicas and indexes |
| Code space | 62^7, about 3.5 trillion |

## High-level design

Stateless API servers, a key-value style table, and a cache for popular codes. Codes are base62 of a unique number. Each server reserves a block of numbers, so creation needs no shared call per request.

## Database schema

```sql
CREATE TABLE links (
  code        text PRIMARY KEY,
  url         text NOT NULL,
  owner_id    bigint,
  created_at  timestamptz NOT NULL DEFAULT now(),
  expires_at  timestamptz
);
```

## API contracts

| Request | Response |
|---|---|
| `POST /links { url, expiresAt? }` | `201 { code }`, `400`, `429` |
| `GET /:code` | `302` with `Location`, or `404` |

A `302` keeps visitors coming through the service, so a link can be changed or disabled; `301` may be cached by browsers.

## Architecture and flow

```mermaid
flowchart LR
  V[visitor] --> L[load balancer] --> A[API] --> C[(cache)]
  C -.miss.-> D[(database + replicas)]
  A --> I[id block allocator]
```

Redirect: check the cache, then the database, then store in the cache with a time limit.

## Scaling

Cache hot codes, add read replicas, then partition by code. Record clicks through a queue so analytics never slows a redirect.

## Failure scenarios

| Failure | Response |
|---|---|
| Cache down | read the database; limit load |
| Primary down | existing links still redirect from replicas and cache |
| Allocator down | servers use the rest of their block |
| Server restarts | unused ids are lost, which is harmless |

## Security

Allow only `http` and `https`. Rate limit creation, check destinations against abuse lists, and offer takedown. Sequential codes can be guessed: use random codes if links must be private.

## TypeScript implementation

- [url-shortener.ts](../demo/src/url-shortener.ts) and [tests](../demo/test/url-shortener.test.ts)

In memory, to show encoding, validation and expiry.
