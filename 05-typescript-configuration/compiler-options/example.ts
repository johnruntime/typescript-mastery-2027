import assert from "node:assert/strict";

const results = Object.groupBy([1, 2, 3], (n) => (n % 2 ? "odd" : "even"));
assert.deepEqual(results.odd, [1, 3]);
console.log("compiler-options: ok");
