import assert from "node:assert/strict";

async function retry(task, attempts) {
  if (attempts < 1) throw new RangeError("attempts must be at least 1");
  for (let i = 1; ; i++) {
    try {
      return await task();
    } catch (error) {
      if (i >= attempts) throw error;
    }
  }
}

async function mapSeries(items, fn) {
  const results = [];
  for (const item of items) results.push(await fn(item));
  return results;
}

let tries = 0;
const flaky = async () => {
  if (++tries < 3) throw new Error("not yet");
  return "done";
};
assert.equal(await retry(flaky, 3), "done");
assert.deepEqual(await mapSeries([1, 2], async (n) => n * 2), [2, 4]);
