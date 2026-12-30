# Case study: Multi-tenant SaaS platform

[Previous](../payment-processing/README.md) · [Case studies](../README.md) · [Next](../distributed-job-queue/README.md)

## Problem

Serve many organisations from one application, keeping each organisation's data private.

## Functional requirements

- Create organisations, invite members, assign roles.
- Manage projects within an organisation.
- Plans with usage limits.
- Out of scope: billing (see payment processing).

## Non-functional requirements

- No tenant can read or change another tenant's data.
- One busy tenant must not slow the others.
- A tenant's data can be exported and deleted.

## Capacity estimate

Assume 10,000 tenants with 50 users each, 30% active daily, and 200 requests per active user.

| Measure | Value |
|---|---|
| Users | 500,000, of whom 150,000 are active daily |
| Requests | 30 million a day, about 347 a second, 1,040 at a 3x peak |

## High-level design

Start with a shared database and a `tenant_id` on every table. The server takes the tenant from the signed-in session and membership, not from anything the client can edit. Very large or regulated tenants can move to their own database.

## Database schema

```sql
CREATE TABLE tenants (id uuid PRIMARY KEY, name text NOT NULL, plan text NOT NULL);
CREATE TABLE memberships (tenant_id uuid REFERENCES tenants, user_id uuid, role text NOT NULL, PRIMARY KEY (tenant_id, user_id));
CREATE TABLE projects (tenant_id uuid NOT NULL REFERENCES tenants, id uuid, name text NOT NULL, PRIMARY KEY (tenant_id, id));
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON projects
  USING (tenant_id = current_setting('app.tenant_id')::uuid);
```

Set `app.tenant_id` for each transaction with `set_config('app.tenant_id', $1, true)`, so a pooled connection does not keep it. The application must not connect as a superuser or a role with `BYPASSRLS`.

## API contracts

| Request | Response |
|---|---|
| `GET /orgs/:org/projects` | the tenant's projects |
| `POST /orgs/:org/projects` | `201`, or `403` at the plan limit |
| `POST /orgs/:org/invitations` | `202` |

The `:org` value is checked against the user's memberships on every request. A project of another tenant returns `404`.

## Architecture and flow

```mermaid
flowchart LR
  U[user] --> A[API] --> M{member of org?}
  M -->|no| N[404]
  M -->|yes| T[transaction with tenant id] --> DB[(shared database with row security)]
  A --> J[queue carrying tenant id]
```

## Scaling

Lead indexes with `tenant_id`. Rate limit and queue fairly per tenant. Cache keys must include the tenant. Shard by tenant when one database is not enough.

## Failure scenarios

| Failure | Response |
|---|---|
| A query forgets the tenant filter | row security still blocks it |
| One tenant floods the API | per-tenant rate limits and quotas |
| Two requests pass the plan limit together | check the count under a lock on the tenant row |
| A tenant deletes data by mistake | soft delete and tested restore |

## Security

Test cross-tenant access in the automated tests. Include the tenant in storage paths, cache keys, search filters, job payloads and logs. Support staff access must be limited and audited.

## TypeScript implementation

- [tenancy.ts](../demo/src/tenancy.ts) and [tests](../demo/test/tenancy.test.ts)

Tenant-bound queries and plan limits. It does not implement memberships or database row security.
