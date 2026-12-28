import assert from "node:assert/strict";
import { test } from "node:test";
import { openAccount, transfer } from "../src/accounts.ts";
import { createPool } from "../src/db.ts";
import { findByOwner } from "../src/drizzle.ts";
import { migrate } from "../src/migrate.ts";

test("PostgreSQL migrations, transactions and ORM", async (t) => {
  const pool = createPool();
  t.after(() => pool.end());
  await pool.query("DROP TABLE IF EXISTS accounts, schema_migrations");

  assert.deepEqual(await migrate(pool), ["001_accounts.sql"]);
  assert.deepEqual(await migrate(pool), []);

  const a = await openAccount(pool, "amna", 100);
  const b = await openAccount(pool, "bilal", 0);

  // Ten competing transfers of 30 from a balance of 100: exactly three can succeed.
  const results = await Promise.allSettled(
    Array.from({ length: 10 }, () => transfer(pool, a, b, 30)),
  );
  assert.equal(results.filter((r) => r.status === "fulfilled").length, 3);
  assert.equal((await findByOwner(pool, "amna"))?.cents, 10);
  assert.equal((await findByOwner(pool, "bilal"))?.cents, 90);

  await assert.rejects(transfer(pool, a, 9999, 1), /not found/);
  const hostile = "x'; DROP TABLE accounts; --";
  assert.equal(await findByOwner(pool, hostile), undefined);
});
