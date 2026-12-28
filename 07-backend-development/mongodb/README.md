# MongoDB

[Previous](../orms/README.md) · [Module](../README.md) · [Next](../redis/README.md)

MongoDB stores documents. It fits data that is read and written as one nested unit. If you find yourself joining many collections, a relational database may fit better.

- Design around your queries: embed what is read together, reference what grows without limit.
- Add a `$jsonSchema` validator and indexes.
- A single document update is atomic. Transactions across documents need a replica set.
- Validate input so a client cannot send query operators where a string is expected.

The driver's generic types are not runtime checks.

```bash
cd 07-backend-development/mongodb/demo
docker compose up -d && npm install && npm run check
```

The tests drop the `course_test` database.

## Code

- [notes.ts](../mongodb/demo/src/notes.ts)
- [tests](../mongodb/demo/test/mongo.test.ts)

## Exercise

Add a query for notes by tag and an index that supports it.
