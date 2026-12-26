import assert from "node:assert/strict";

const ok = Promise.resolve(2);
const bad = Promise.reject(new Error("network"));

const results = await Promise.allSettled([ok, bad]);
assert.deepEqual(
  results.map((r) => r.status),
  ["fulfilled", "rejected"],
);

const message = await ok
  .then((n) => {
    throw new Error("step failed", { cause: n });
  })
  .catch((error) => error.message);
assert.equal(message, "step failed");

console.log("promises: ok");
