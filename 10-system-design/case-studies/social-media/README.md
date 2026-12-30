# Case study: Social media platform

[Previous](../video-streaming/README.md) · [Case studies](../README.md) · [Next](../payment-processing/README.md)

## Problem

Let people follow each other, publish short posts and read a feed of recent posts from those they follow.

## Functional requirements

- Publish a post, follow and unfollow.
- Read a newest-first feed, a page at a time.
- Out of scope: ranking, advertising, direct messages.

## Non-functional requirements

- A feed page loads in under 300 ms for most requests.
- Posts are durable. A feed may lag by a few seconds.
- Deleted and blocked content must not be shown.

## Capacity estimate

Assume 10 million daily users, each publishing 2 posts and reading their feed 20 times a day, with 200 followers on average.

| Measure | Value |
|---|---|
| New posts | 20 million a day, about 231 a second |
| Feed reads | 200 million a day, about 2,315 a second, 6,900 at a 3x peak |
| Timeline inserts if every post is pushed | 4 billion a day, about 46,300 a second |

Reads are frequent, so feeds are prepared in advance. Very large accounts make that expensive.

## High-level design

A post service stores posts and publishes an event. Fan-out workers add the post ID to each follower's timeline in a cache. Posts from very large accounts are not pushed; they are merged in when the feed is read.

## Database schema

```sql
CREATE TABLE posts (id bigint PRIMARY KEY, author_id bigint NOT NULL, body text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), deleted_at timestamptz);
CREATE INDEX posts_by_author ON posts (author_id, id DESC);
CREATE TABLE follows (follower_id bigint, author_id bigint, PRIMARY KEY (follower_id, author_id));
CREATE INDEX followers_of ON follows (author_id, follower_id);
```

Timelines hold recent post IDs only, and can be rebuilt from these tables.

## API contracts

| Request | Response |
|---|---|
| `POST /posts` with `Idempotency-Key` | `201 { id }` |
| `PUT /follows/:authorId` | `204` |
| `DELETE /follows/:authorId` | `204` |
| `GET /feed?before=&limit=` | `{ posts, nextCursor }` |

## Architecture and flow

```mermaid
flowchart LR
  C[client] --> API --> P[(posts)]
  API --> Q[queue] --> F[fan-out workers] --> T[(timelines)]
  API -->|read| T
  API -->|large accounts| P
```

## Scaling

Partition timelines by reader and posts by author. Keep only the newest few hundred IDs per timeline, and skip fan-out to inactive users, rebuilding their feed when they return. Use a cursor, not an offset, for paging.

## Failure scenarios

| Failure | Response |
|---|---|
| Fan-out backlog | feeds lag; add workers and alert on queue age |
| Event delivered twice | adding an ID that is already present does nothing |
| Timeline cache lost | rebuild from posts and follows |
| One post becomes very popular | cache it and limit reads per client |

## Security

Check blocks, privacy and deletion when the feed is read, because timelines can be stale. Escape post text on display, rate limit posting and following, and provide reporting and moderation.

## TypeScript implementation

- [feed.ts](../demo/src/feed.ts) and [tests](../demo/test/feed.test.ts)

Push and pull fan-out, duplicate removal and cursor paging. It does not implement unfollow, deletion or blocking.
