import assert from "node:assert/strict";
import { test } from "node:test";
import { hashRing, roundRobin } from "../src/balancing.ts";
import { downtimeMinutesPerYear, estimate, redundant, serial } from "../src/capacity.ts";
import { circuitBreaker, idempotency, retry, tokenBucket } from "../src/resilience.ts";

test("capacity and availability", () => {
  const result = estimate({
    dailyActiveUsers: 864_000,
    requestsPerUserPerDay: 10,
    writeRatio: 0.1,
    bytesPerWrite: 1000,
    peakFactor: 3,
    retentionDays: 365,
  });
  assert.equal(result.averageRps, 100);
  assert.equal(result.peakRps, 300);
  assert.equal(result.storageBytes, 315_360_000_000);
  assert.ok(serial(0.99, 0.99) < 0.99);
  assert.ok(redundant(0.99, 2) > 0.999);
  assert.ok(Math.abs(downtimeMinutesPerYear(0.999) - 525.6) < 0.01);
});

test("round robin and consistent hashing", () => {
  const next = roundRobin(["a", "b"]);
  assert.deepEqual([next(), next(), next()], ["a", "b", "a"]);

  const keys = Array.from({ length: 2000 }, (_, i) => `user-${i}`);
  const before = hashRing(["a", "b", "c"]);
  const after = hashRing(["a", "b", "c", "d"]);
  const moved = keys.filter((key) => before(key) !== after(key));
  assert.ok(moved.every((key) => after(key) === "d")); // keys only move to the new node
  assert.ok(moved.length > 200 && moved.length < 800, `moved ${moved.length}`);
});

test("token bucket", () => {
  let time = 0;
  const take = tokenBucket(2, 1, () => time);
  assert.deepEqual([take(), take(), take()], [true, true, false]);
  time = 1000;
  assert.deepEqual([take(), take()], [true, false]);
});

test("circuit breaker opens and recovers", async () => {
  let time = 0;
  const guard = circuitBreaker(2, 100, () => time);
  const fail = async () => {
    throw new Error("down");
  };
  await assert.rejects(guard(fail), /down/);
  await assert.rejects(guard(fail), /down/);
  await assert.rejects(
    guard(async () => "ok"),
    /Circuit open/,
  );
  time = 100;
  assert.equal(await guard(async () => "ok"), "ok");
});

test("retry backs off and gives up", async () => {
  const waits: number[] = [];
  const options = { random: () => 1, sleep: async (ms: number) => void waits.push(ms) };
  let calls = 0;
  await assert.rejects(
    retry(async () => {
      calls++;
      throw new Error("no");
    }, options),
  );
  assert.deepEqual([calls, waits], [3, [100, 200]]);
});

test("idempotency acts once", async () => {
  const once = idempotency<number>();
  let charges = 0;
  const charge = async () => ++charges;
  const [a, b] = await Promise.all([once("k", "500", charge), once("k", "500", charge)]);
  assert.deepEqual([a, b, charges], [1, 1, 1]);
  await assert.rejects(once("k", "900", charge), /different request/);
});
