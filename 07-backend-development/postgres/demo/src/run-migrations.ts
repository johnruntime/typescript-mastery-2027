import { createPool } from "./db.ts";
import { migrate } from "./migrate.ts";

const pool = createPool();
try {
  console.log("applied:", await migrate(pool));
} finally {
  await pool.end();
}
