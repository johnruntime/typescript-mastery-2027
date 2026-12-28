# PostgreSQL

[Previous](../authorization/README.md) · [Module](../README.md) · [Next](../orms/README.md)

PostgreSQL is a relational database and a sensible default when data has relationships and must stay consistent.

## Essentials

- **Constraints** (`NOT NULL`, `UNIQUE`, `CHECK`, foreign keys) protect data whatever the application does.
- **Placeholders** (`$1`) prevent SQL injection. Never build SQL from user input by joining strings.
- **Transactions** make several changes succeed or fail together. `FOR UPDATE` locks rows you are about to change.
- **Migrations** are versioned schema changes. Do not edit one that has been applied; add another.
- **Connection pooling** reuses connections. Total connections are pool size times instances.
- **Indexes** speed reads and cost writes. Check plans with `EXPLAIN ANALYZE`.

`bigint` comes back from `pg` as a string by default, because it may not fit in a JavaScript number.

## Run it

```bash
cd 07-backend-development/postgres/demo
docker compose up -d
npm install
export DATABASE_URL=postgres://postgres:local-only-password@localhost:5432/postgres
npm run check
```

The tests delete and recreate tables. Use a throwaway database.

## Code

- [db.ts](../postgres/demo/src/db.ts)
- [migrate.ts](../postgres/demo/src/migrate.ts)
- [accounts.ts](../postgres/demo/src/accounts.ts)
- [tests](../postgres/demo/test/postgres.test.ts)

## Exercise

Add a `transfers` table and record each transfer inside the same transaction.
