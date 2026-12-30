import assert from "node:assert/strict";
import { test } from "node:test";
import { createJobQueue } from "../src/job-queue.ts";

test("leases expire, stale workers are refused, failures dead-letter", () => {
  let time = 0;
  const queue = createJobQueue(2, () => time);
  queue.add("j");
  const first = queue.lease(100)!;
  assert.equal(queue.lease(100), undefined);

  time = 100;
  const second = queue.lease(100)!;
  assert.equal(queue.complete("j", first.token), false);
  assert.equal(queue.reject("j", second.token), true);
  assert.deepEqual(queue.dead, ["j"]);

  queue.add("k");
  const only = queue.lease(100)!;
  assert.equal(queue.complete("k", only.token), true);
});
