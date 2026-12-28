import type { Redis } from "ioredis";
import type { z } from "zod";

// Cache-aside: read the cache, else load from the source and store with a time limit.
export function createCache<T>(redis: Redis, schema: z.ZodType<T>, ttlSeconds: number) {
  const inFlight = new Map<string, Promise<T>>();

  return {
    async get(key: string, load: () => Promise<T>): Promise<T> {
      const hit = await redis.get(key);
      if (hit !== null) {
        const parsed = schema.safeParse(JSON.parse(hit));
        if (parsed.success) return parsed.data; // old shapes are treated as a miss
      }

      // Callers in this process share one load, which limits a stampede.
      let pending = inFlight.get(key);
      if (!pending) {
        pending = load()
          .then(async (value) => {
            await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
            return value;
          })
          .finally(() => inFlight.delete(key));
        inFlight.set(key, pending);
      }
      return pending;
    },
    invalidate: (key: string) => redis.del(key),
  };
}
