# Case study: Scalable authentication platform

[Previous](../distributed-job-queue/README.md) · [Case studies](../README.md)

## Problem

Provide sign-up, sign-in and sessions for several applications.

## Functional requirements

- Register, sign in, sign out, reset a password.
- Passkeys or a second factor.
- List and revoke sessions.
- Out of scope: a complete OpenID Connect provider.

## Non-functional requirements

- Sign-in stays available, because every application depends on it.
- A stolen database does not reveal passwords.
- Access can be revoked within minutes.

## Capacity estimate

Assume 10 million users, 1 million active daily, 2 sign-ins and 4 session refreshes each.

| Measure | Value |
|---|---|
| Sign-ins | 2 million a day, about 23 a second, 230 at a 10x peak |
| Refreshes | 4 million a day, about 46 a second |
| Password hashing at peak, at 50 ms each | about 12 CPU cores |
| Sessions, 10 million of 1 KB | about 10 GB |

Password hashing is deliberately slow and uses memory, so size it separately.

## High-level design

Sign-in checks the credential and creates a session. Applications receive a short-lived signed access token and verify it with published public keys. A longer-lived refresh token is stored hashed and replaced on every use.

## Database schema

```sql
CREATE TABLE users (id uuid PRIMARY KEY, email text NOT NULL UNIQUE, password_hash text, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE sessions (id uuid PRIMARY KEY, user_id uuid NOT NULL REFERENCES users, expires_at timestamptz NOT NULL, revoked_at timestamptz);
CREATE TABLE refresh_tokens (token_hash bytea PRIMARY KEY, session_id uuid NOT NULL REFERENCES sessions, used_at timestamptz);
CREATE TABLE credentials (id bytea PRIMARY KEY, user_id uuid NOT NULL REFERENCES users, public_key bytea NOT NULL);
```

Normalise email addresses before saving them.

## API contracts

| Request | Response |
|---|---|
| `POST /register` | `202`, the same whether or not the email exists |
| `POST /login` | `200` with tokens, or `401` with one general message |
| `POST /token/refresh` | new token pair |
| `POST /logout` | `204` |
| `GET /.well-known/jwks.json` | public signing keys |

## Architecture and flow

```mermaid
sequenceDiagram
  participant U as User
  participant A as Auth service
  participant S as Application
  U->>A: sign in
  A-->>U: access and refresh tokens
  U->>S: request with access token
  S->>A: fetch public keys, then cache them
  S-->>U: response
```

## Scaling

Applications verify tokens themselves, so ordinary requests do not call the auth service. Keep it stateless, replicate the database, and run hashing on its own workers with a limit on how many run at once.

## Failure scenarios

| Failure | Response |
|---|---|
| Auth service down | existing access tokens work until they expire |
| A used refresh token appears again | treat as theft and revoke the session |
| Signing key leaked | remove it, rotate and revoke sessions |
| Password guessing | rate limit by account and address, with growing delays |

## Security

Hash passwords with Argon2id. Keep browser tokens in `HttpOnly`, `Secure`, `SameSite` cookies and protect against CSRF. Reset links are single-use and expire. Check the token's issuer, audience, expiry and allowed algorithm. Prefer an established identity provider to building your own.

## TypeScript implementation

- [signing-keys.ts](../demo/src/signing-keys.ts) and [tests](../demo/test/signing-keys.test.ts)

Signing key rotation and retirement only. The [authentication lesson](../../../07-backend-development/authentication/README.md) covers passwords and tokens. Use a maintained JWT library in real systems.
