# Case study: Real-time chat

[Previous](../url-shortener/README.md) · [Case studies](../README.md) · [Next](../ecommerce/README.md)

## Problem

Deliver messages between users quickly, including those who were offline.

## Functional requirements

- One-to-one and group conversations.
- History and catch-up after reconnecting.
- Out of scope: calls, end-to-end encryption.

## Non-functional requirements

- Online delivery usually under 500 ms.
- An acknowledged message is never lost.
- One order within each conversation.

## Capacity estimate

Assume 10 million daily users sending 40 messages each, 300 bytes per message, and 10% connected at once.

| Measure | Value |
|---|---|
| Messages | about 4,600 per second, 14,000 at a 3x peak |
| Storage | 120 GB a day, about 44 TB a year |
| Connections | 1 million; 20 gateways at 50,000 each, plus spares |

## High-level design

WebSocket gateways hold connections. A message service assigns a sequence number per conversation, stores the message, then publishes it to the gateways of the members.

## Database schema

```sql
CREATE TABLE messages (
  conversation_id bigint NOT NULL,
  seq             bigint NOT NULL,
  sender_id       bigint NOT NULL,
  client_id       uuid   NOT NULL,
  body            text   NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (conversation_id, seq),
  UNIQUE (conversation_id, sender_id, client_id)
);
CREATE TABLE members (
  conversation_id bigint, user_id bigint, last_read_seq bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (conversation_id, user_id)
);
```

## API contracts

| Message | Direction |
|---|---|
| `{ type: "send", conversationId, clientId, text }` | client to server |
| `{ type: "ack", clientId, seq }` | server to client |
| `{ type: "message", conversationId, seq, sender, text }` | server to client |
| `GET /conversations/:id/messages?after=seq` | catch-up |

## Architecture and flow

```mermaid
sequenceDiagram
  A->>Gateway: send (clientId)
  Gateway->>Messages: store, assign seq
  Messages-->>A: ack (seq)
  Messages->>Broker: publish
  Broker->>Gateway: deliver to members
  Gateway->>B: message (seq)
```

## Scaling

Partition messages by conversation. Keep a registry of which gateway holds each user. For very large groups, let clients pull instead of pushing to everyone. Send push notifications to offline users.

## Failure scenarios

| Failure | Response |
|---|---|
| Gateway dies | clients reconnect with backoff and jitter, then catch up |
| Ack is lost | client resends the same `clientId`; no duplicate |
| Broker delays | history remains correct |
| Gap in numbers | client requests the missing range |

## Security

Authenticate the connection, check membership on every send and read, limit size and rate, escape text when displaying it, and define retention and deletion.

## TypeScript implementation

- [chat.ts](../demo/src/chat.ts) and [tests](../demo/test/chat.test.ts)

Shows sequence numbers, safe resends, membership and catch-up. Connections are covered in the [WebSocket lesson](../../../07-backend-development/websockets/README.md).
