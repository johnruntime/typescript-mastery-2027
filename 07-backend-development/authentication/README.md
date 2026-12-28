# Authentication

[Previous](../error-handling-and-logging/README.md) · [Module](../README.md) · [Next](../authorization/README.md)

Authentication answers **who is this?**

## Passwords

Never store or encrypt passwords. Hash them with a slow, salted algorithm. Use **Argon2id**; see the [OWASP password storage guide](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).

## Sessions or JWT

| | Server session | Signed access token (JWT) |
|---|---|---|
| Check | database or cache lookup | verify signature |
| Revoke | immediately | only when it expires |
| Good for | most web applications | calls between services, APIs |

A JWT is signed, not encrypted: anyone holding it can read it. Keep lifetimes short and pin the algorithm, issuer and audience when verifying.

## Refresh token rotation

```mermaid
sequenceDiagram
  Client->>API: login
  API->>Client: access token + refresh token A
  Client->>API: refresh with A
  API->>Client: new access token + refresh token B
  Client->>API: refresh with A again
  API->>Client: 401, all sessions in this family end
```

In browsers, keep refresh tokens in `HttpOnly`, `Secure`, `SameSite` cookies rather than `localStorage`, and protect cookie requests against CSRF. The demo returns tokens in JSON to stay small.

For production, consider an established identity provider or authentication library before writing your own.

## Code

- [password.ts](../authentication/demo/src/password.ts)
- [tokens.ts](../authentication/demo/src/tokens.ts)
- [service.ts](../authentication/demo/src/service.ts)
- [rate-limit.ts](../authentication/demo/src/rate-limit.ts)
- [tests](../authentication/demo/test/auth.test.ts)

## Exercise

Add a password change that ends all other sessions.
