import assert from "node:assert/strict";

const log = [];
const load = async (id) => {
  log.push(`start ${id}`);
  await null;
  log.push(`end ${id}`);
  return id;
};

await Promise.all([load(1), load(2)]);
assert.deepEqual(log, ["start 1", "start 2", "end 1", "end 2"]);

async function safe() {
  try {
    return await Promise.reject(new Error("x"));
  } catch {
    return "handled";
  }
}
assert.equal(await safe(), "handled");

console.log("async/await: ok");
