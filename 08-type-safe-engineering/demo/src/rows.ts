import { z } from "zod";
import { userIdSchema } from "./ids.ts";

// Database drivers return untyped rows. Validate and rename at the edge.
export const userRowSchema = z
  .object({ user_id: userIdSchema, full_name: z.string(), created_at: z.date() })
  .transform((row) => ({
    id: row.user_id,
    name: row.full_name,
    createdAt: row.created_at.toISOString(),
  }));
