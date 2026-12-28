# Drizzle and Prisma

[Previous](../postgres/README.md) · [Module](../README.md) · [Next](../mongodb/README.md)

An ORM or query builder adds types to database access. It does not remove the need to understand SQL, indexes or transactions.

| | Drizzle | Prisma |
|---|---|---|
| Schema | TypeScript | its own schema language |
| Query style | close to SQL | object API |

## Versions

- **Drizzle**: the demo uses the 0.45 line. Version 1.0 was still a release candidate, with breaking changes; see the [release notes](https://orm.drizzle.team/docs/latest-releases).
- **Prisma**: [version 8 became generally available for PostgreSQL](https://www.prisma.io/changelog/2026-12-25) on 25 December 2026 with a new API. Other databases were still early access, and Prisma 7 receives fixes for 18 months. Follow the official guide for your version. This course has no tested Prisma code yet.

Types describe what you declared, not what the database contains. Keep schema and migrations in step, and test against a real database.

## Code

- [drizzle.ts](../postgres/demo/src/drizzle.ts)

## Exercise

Write a Drizzle query that returns accounts with a balance above a value.
