import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { Redis } from "ioredis";
import { z } from "zod";
import { createCache } from "../src/cache.ts";
import { redisOptions } from "../src/connection.ts";
import { createEmailQueue } from "../src/jobs.ts";
import { allow } from "../src/rate-limit.ts";

test("cache and rate limit", async (t) => {
  const redis = new Redis(redisOptions());
  t.after(() => redis.quit());
  const prefix = randomUUID();

  let loads = 0;
  const cache = createCache(redis, z.object({ n: z.number() }), 30);
  const load = async () => ({ n: ++loads });
  const [a, b] = await Promise.all([cache.get(prefix, load), cache.get(prefix, load)]);
  assert.deepEqual([a, b, loads], [{ n: 1 }, { n: 1 }, 1]);
  await cache.invalidate(prefix);
  assert.deepEqual(await cache.get(prefix, load), { n: 2 });

  const key = `${prefix}:limit`;
  const results = [];
  for (let i = 0; i < 3; i++) results.push(await allow(redis, key, 2, 10_000));
  assert.deepEqual(results, [true, true, false]);
  assert.ok((await redis.pttl(key)) > 0);
});

test("background jobs retry and ignore duplicates", { timeout: 20_000 }, async (t) => {
  let calls = 0;
  const jobs = await createEmailQueue(`email-${randomUUID()}`, async () => {
    if (++calls === 1) throw new Error("mail server unavailable");
  });
  t.after(async () => {
    await jobs.queue.obliterate({ force: true });
    await jobs.close();
  });

  const data = { orderId: "42", to: "a@example.com" };
  const first = await jobs.enqueue(data);
  await jobs.enqueue(data);
  await first.waitUntilFinished(jobs.events, 10_000);
  assert.equal(calls, 2); // one failure, one successful retry, no duplicate
});
