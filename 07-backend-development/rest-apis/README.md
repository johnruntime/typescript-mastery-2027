# REST APIs

[Previous](../nodejs-with-typescript/README.md) · [Module](../README.md) · [Next](../express/README.md)

Name resources with nouns and let the method say the action.

| Request | Meaning | Success |
|---------|---------|---------|
| `GET /tasks?limit=20&offset=0` | list | 200 |
| `GET /tasks/:id` | read | 200 |
| `POST /tasks` | create | 201 with `Location` |
| `PATCH /tasks/:id` | change part | 200 |
| `DELETE /tasks/:id` | remove | 204 |

Use 400 for invalid input, 401 for unauthenticated, 403 for forbidden, 404 for missing, 409 for conflicts, 429 for too many requests and 500 for your own faults.

Always bound list sizes. Offset pagination is simple; cursor pagination stays stable and fast on large, changing tables.

## API architecture

```mermaid
flowchart LR
  R[route: HTTP] --> S[service: rules] --> P[repository: storage]
```

## Code

- [src/tasks/schema.ts](../demo/src/tasks/schema.ts)
- [test/contract.ts](../demo/test/contract.ts)

## Exercise

Add `?done=true` filtering, validated by the page schema.
