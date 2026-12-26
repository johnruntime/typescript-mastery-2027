import assert from "node:assert/strict";

const delay = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("timeout")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

assert.equal(await delay(5, "a"), "a");
assert.equal(await withTimeout(delay(5, 1), 50), 1);
await assert.rejects(withTimeout(delay(50), 5), /timeout/);
