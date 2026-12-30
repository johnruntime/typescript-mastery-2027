# Case study: Notification service

[Previous](../ecommerce/README.md) · [Case studies](../README.md) · [Next](../video-streaming/README.md)

## Problem

Let other services notify users by email, push or SMS while respecting their choices.

## Functional requirements

- Accept notification requests, apply templates and preferences.
- Retry failed deliveries and record status.
- Quiet hours for non-urgent messages.

## Non-functional requirements

- Urgent messages leave within seconds.
- Accepted requests are not lost.
- Duplicates are rare, never deliberate.

## Capacity estimate

Assume 10 million users and 50 million notifications a day, 500 bytes per record, kept 30 days.

| Measure | Value |
|---|---|
| Average | about 580 per second |
| Campaign to everyone in 10 minutes | about 16,700 per second |
| History | about 750 GB |

## High-level design

An API stores the request and queues it. A planner applies preferences. Separate queues and workers per channel and priority call providers.

## Database schema

```sql
CREATE TABLE notifications (id uuid PRIMARY KEY, user_id bigint NOT NULL, template text NOT NULL, urgent boolean NOT NULL, created_at timestamptz DEFAULT now());
CREATE TABLE deliveries (notification_id uuid REFERENCES notifications, channel text, status text NOT NULL, attempts int NOT NULL DEFAULT 0,
  PRIMARY KEY (notification_id, channel));
CREATE TABLE preferences (user_id bigint PRIMARY KEY, channels text[] NOT NULL, quiet_from smallint, quiet_to smallint, time_zone text NOT NULL);
```

## API contracts

| Request | Response |
|---|---|
| `POST /notifications { id, userId, template, data, urgent }` | `202` |
| `GET /notifications/:id` | delivery status |
| `PUT /users/:id/preferences` | `204` |

The caller supplies `id`, which makes retries safe.

## Architecture and flow

```mermaid
flowchart LR
  S[services] --> A[API] --> DB[(store)]
  A --> Q[queue] --> P[planner]
  P --> E[email queue] --> EW[email workers]
  P --> M[push queue] --> MW[push workers]
  P --> SQ[sms queue] --> SW[sms workers]
```

## Scaling

Scale workers per channel. Keep campaigns in a low-priority queue so they cannot delay password resets. Respect provider rate limits.

## Failure scenarios

| Failure | Response |
|---|---|
| Provider down | retry with backoff, circuit breaker, second provider |
| Invalid address or token | stop retrying and disable it |
| Worker crashes after sending | may send twice; use provider idempotency where offered |
| Queue grows | alert on oldest message age |

## Security

Authenticate calling services, escape template data, keep secrets and message contents out of logs, honour opt-outs and cap SMS spending.

## TypeScript implementation

- [notifications.ts](../demo/src/notifications.ts) and [tests](../demo/test/notifications.test.ts)

The planning step: preferences, quiet hours and duplicate requests.
