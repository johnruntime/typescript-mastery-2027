import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.url(),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  // z.coerce.boolean() would turn the string "false" into true.
  DEBUG: z.stringbool().default(false),
});

export function parseEnv(env: Record<string, string | undefined>) {
  const result = envSchema.safeParse(env);
  // The message names the bad variables without printing their values.
  if (!result.success) throw new Error(`Invalid environment:\n${z.prettifyError(result.error)}`);
  return result.data;
}
