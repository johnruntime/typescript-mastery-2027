import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { bigint, integer, pgTable, text } from "drizzle-orm/pg-core";
import type pg from "pg";

// Describes the table created by the SQL migration. Keep the two in step.
export const accounts = pgTable("accounts", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  owner: text().notNull().unique(),
  cents: bigint({ mode: "number" }).notNull(),
});

export type Account = typeof accounts.$inferSelect;

export async function findByOwner(pool: pg.Pool, owner: string): Promise<Account | undefined> {
  const db = drizzle({ client: pool });
  const rows = await db.select().from(accounts).where(eq(accounts.owner, owner)).limit(1);
  return rows[0];
}
