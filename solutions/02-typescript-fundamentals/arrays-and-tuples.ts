import assert from "node:assert/strict";

function minMax(values: readonly number[]): [min: number, max: number] | undefined {
  if (values.length === 0) return undefined;
  return [Math.min(...values), Math.max(...values)];
}

assert.deepEqual(minMax([3, 1, 2]), [1, 3]);
assert.equal(minMax([]), undefined);
