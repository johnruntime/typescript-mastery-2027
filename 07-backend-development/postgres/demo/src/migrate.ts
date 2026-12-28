import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import type pg from "pg";
import { withTransaction } from "./db.ts";

const directory = join(import.meta.dirname, "../migrations");

// Applies each new SQL file once, in name order. Returns the files applied.
export async function migrate(pool: pg.Pool): Promise<string[]> {
  return withTransaction(pool, async (client) => {
    // Stops two starting instances from migrating at the same time.
    await client.query("SELECT pg_advisory_xact_lock(727001)");
    await client.query("CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY)");
    const done = await client.query<{ name: string }>("SELECT name FROM schema_migrations");
    const applied = new Set(done.rows.map((row) => row.name));

    const files = (await readdir(directory)).filter((f) => f.endsWith(".sql")).sort();
    const pending = files.filter((file) => !applied.has(file));
    for (const file of pending) {
      await client.query(await readFile(join(directory, file), "utf8"));
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
    }
    return pending;
  });
}
