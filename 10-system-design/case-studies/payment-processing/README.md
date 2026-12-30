# Case study: Payment processing system

[Previous](../social-media/README.md) · [Case studies](../README.md) · [Next](../multi-tenant-saas/README.md)

## Problem

Take payments from buyers for merchants, without losing money or charging twice. Card handling is done by a licensed payment provider.

## Functional requirements

- Create a payment, receive the result, refund it.
- Record every movement of money.
- Reconcile with the provider's reports.
- Out of scope: storing card numbers, currency exchange.

## Non-functional requirements

- Correctness comes before availability.
- A retried request never charges twice.
- Records are kept and auditable for 7 years. The real period depends on the law where you operate.

## Capacity estimate

Assume 1 million payments a day and about 3 KB of records for each.

| Measure | Value |
|---|---|
| Average rate | about 11.6 payments a second, 116 at a 10x peak |
| New data | about 3 GB a day, 1.1 TB a year |
| Kept for 7 years | about 7.7 TB, before indexes and copies |

The load is modest. Correctness, not speed, shapes the design.

## High-level design

The API saves a payment as pending, then calls the provider with an idempotency key. The provider's signed webhook reports the result. The state change, the ledger entries and an outbox event are written in one database transaction.

## Database schema

```sql
CREATE TABLE payments (
  id uuid PRIMARY KEY, merchant_id bigint NOT NULL, amount_cents bigint NOT NULL CHECK (amount_cents > 0),
  currency char(3) NOT NULL, status text NOT NULL CHECK (status IN ('pending','succeeded','failed','refunded')),
  idempotency_key text NOT NULL, provider_ref text UNIQUE, UNIQUE (merchant_id, idempotency_key)
);
CREATE TABLE ledger_transactions (id uuid PRIMARY KEY, key text NOT NULL UNIQUE, payment_id uuid REFERENCES payments);
CREATE TABLE ledger_entries (transaction_id uuid REFERENCES ledger_transactions, account text NOT NULL, amount_cents bigint NOT NULL, currency char(3) NOT NULL);
CREATE TABLE outbox (id bigserial PRIMARY KEY, payload jsonb NOT NULL, sent_at timestamptz);
```

Ledger rows are only added, never changed. A correction is a new transaction.

## API contracts

| Request | Response |
|---|---|
| `POST /payments` with `Idempotency-Key` | `202 { id, status: "pending" }` |
| `GET /payments/:id` | payment and status |
| `POST /payments/:id/refunds` with `Idempotency-Key` | `202` |
| `POST /webhooks/provider` | `200` after it is stored |

## Architecture and flow

```mermaid
sequenceDiagram
  participant M as Merchant
  participant A as API
  participant D as Database
  participant P as Provider
  M->>A: create payment with key
  A->>D: save as pending
  A->>P: charge with the same key
  P-->>A: signed webhook
  A->>D: status, ledger and outbox together
```

## Scaling

Run several stateless API instances in front of one primary database with a synchronous standby. Send reports to a replica, partition old records by date, and split by merchant only if the primary can no longer keep up.

## Failure scenarios

| Failure | Response |
|---|---|
| Timeout calling the provider | the result is unknown: keep it pending, then query or retry with the same key |
| Webhook delivered twice or out of order | unique keys, and allow only valid state changes |
| Webhook never arrives | a scheduled job asks the provider about old pending payments |
| Records disagree with the provider | reconciliation raises it for a person to review |

## Security

Never receive or log card numbers; use the provider's hosted fields. This reduces PCI DSS obligations but does not remove them. Verify webhook signatures and timestamps, authorise by merchant, keep secrets in a secret manager and keep an audit log.

## TypeScript implementation

- [ledger.ts](../demo/src/ledger.ts) and [tests](../demo/test/ledger.test.ts)

A balanced, idempotent ledger. It does not call a provider or handle several currencies.
