import assert from "node:assert/strict";

function apply(values: readonly number[], fn: (value: number) => number): number[] {
  return values.map((value) => fn(value));
}

assert.deepEqual(
  apply([1, 2], (n) => n * 10),
  [10, 20],
);
