import type { Redis } from "ioredis";

// A fixed window shared by every instance of the application.
export async function allow(redis: Redis, key: string, limit: number, windowMs: number) {
  const results = await redis.multi().incr(key).pexpire(key, windowMs, "NX").exec();
  const [error, count] = results?.[0] ?? [new Error("Redis transaction failed"), 0];
  if (error) throw error;
  return Number(count) <= limit;
}
