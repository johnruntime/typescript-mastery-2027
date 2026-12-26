import assert from "node:assert/strict";

function makeCounter() {
  let count = 0;
  return () => ++count;
}

const a = makeCounter();
const b = makeCounter();
assert.equal(a(), 1);
assert.equal(a(), 2);
assert.equal(b(), 1); // separate environment

const withVar = [];
for (var i = 0; i < 3; i++) withVar.push(() => i);
const withLet = [];
for (let j = 0; j < 3; j++) withLet.push(() => j);
assert.deepEqual(
  withVar.map((f) => f()),
  [3, 3, 3],
);
assert.deepEqual(
  withLet.map((f) => f()),
  [0, 1, 2],
);

console.log("closures: ok");
