import assert from "node:assert/strict";

function average(values: number[]): number | undefined {
  if (values.length === 0) return undefined;
  return values.reduce((sum, n) => sum + n, 0) / values.length;
}

assert.equal(average([2, 4]), 3);
assert.equal(average([]), undefined);
