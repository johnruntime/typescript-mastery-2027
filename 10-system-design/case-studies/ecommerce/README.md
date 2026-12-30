# Case study: E-commerce platform

[Previous](../realtime-chat/README.md) · [Case studies](../README.md) · [Next](../notification-service/README.md)

## Problem

Sell products without selling stock that does not exist.

## Functional requirements

- Browse and search products.
- Cart, checkout and order history.
- Out of scope: recommendations, marketplace sellers.

## Non-functional requirements

- Browsing stays available even if checkout has problems.
- No overselling and no lost or duplicated orders.
- Page data p95 under 300 ms.

## Capacity estimate

Assume 1 million daily users viewing 50 pages, and 100,000 orders a day of 2 KB.

| Measure | Value |
|---|---|
| Reads | about 580 per second, 5,800 at a 10x sale peak |
| Orders | about 1.2 per second, 12 at peak |
| Order data | about 73 GB a year |

## High-level design

A modular monolith to begin: catalog, cart, inventory and order modules, with a CDN and cache for browsing and PostgreSQL for orders. Payment is an external provider.

## Database schema

```sql
CREATE TABLE products (id bigint PRIMARY KEY, name text NOT NULL, price_cents bigint NOT NULL);
CREATE TABLE inventory (product_id bigint PRIMARY KEY REFERENCES products, on_hand int NOT NULL CHECK (on_hand >= 0));
CREATE TABLE orders (id uuid PRIMARY KEY, user_id bigint NOT NULL, status text NOT NULL, total_cents bigint NOT NULL);
CREATE TABLE order_lines (order_id uuid REFERENCES orders, product_id bigint, quantity int CHECK (quantity > 0), unit_price_cents bigint,
  PRIMARY KEY (order_id, product_id));
CREATE TABLE holds (order_id uuid, product_id bigint, quantity int, expires_at timestamptz, PRIMARY KEY (order_id, product_id));
```

## API contracts

| Request | Response |
|---|---|
| `GET /products?q=&cursor=` | `200` page |
| `POST /checkout { lines }` with `Idempotency-Key` | `201 { orderId }`, `409` out of stock |
| `POST /webhooks/payments` | `200` after signature check |

Prices are calculated by the server, never taken from the client.

## Architecture and flow

```mermaid
sequenceDiagram
  Buyer->>Shop: checkout
  Shop->>DB: hold stock, create order
  Shop->>Payments: start payment
  Payments-->>Shop: signed webhook
  Shop->>DB: confirm order, reduce stock
```

## Scaling

Cache the catalog, search from an index built from the database, and add read replicas. In a flash sale, queue buyers before checkout. Lock or conditionally update inventory rows.

## Failure scenarios

| Failure | Response |
|---|---|
| Payment abandoned | hold expires |
| Payment arrives after expiry | try to reserve again, else refund |
| Webhook repeated | handle each event id once |
| Webhook missing | reconcile with the provider |

## Security

Use the provider's hosted payment fields so card numbers never reach your servers. Verify webhook signatures, check order ownership, and limit bots.

## TypeScript implementation

- [inventory.ts](../demo/src/inventory.ts) and [tests](../demo/test/inventory.test.ts)

Holds, expiry and retried requests for one process. A database needs a transaction, as in the [PostgreSQL lesson](../../../07-backend-development/postgres/README.md).
