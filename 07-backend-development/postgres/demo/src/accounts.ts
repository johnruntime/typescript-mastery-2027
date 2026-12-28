import type pg from "pg";
import { withTransaction } from "./db.ts";

export async function openAccount(pool: pg.Pool, owner: string, cents: number): Promise<number> {
  // Placeholders keep values separate from SQL, which prevents injection.
  const result = await pool.query<{ id: number }>(
    "INSERT INTO accounts (owner, cents) VALUES ($1, $2) RETURNING id",
    [owner, cents],
  );
  const row = result.rows[0];
  if (!row) throw new Error("Insert returned no row");
  return row.id;
}

export async function transfer(pool: pg.Pool, from: number, to: number, cents: number) {
  if (!Number.isSafeInteger(cents) || cents <= 0) throw new RangeError("Invalid amount");
  if (from === to) throw new RangeError("Accounts must differ");

  await withTransaction(pool, async (client) => {
    // Lock both rows in id order, so opposite transfers cannot deadlock.
    const locked = await client.query(
      "SELECT id FROM accounts WHERE id = ANY($1::int[]) ORDER BY id FOR UPDATE",
      [[from, to]],
    );
    if (locked.rowCount !== 2) throw new Error("Account not found");

    const debit = await client.query(
      "UPDATE accounts SET cents = cents - $2 WHERE id = $1 AND cents >= $2",
      [from, cents],
    );
    if (debit.rowCount !== 1) throw new Error("Insufficient funds");
    await client.query("UPDATE accounts SET cents = cents + $2 WHERE id = $1", [to, cents]);
  });
}
