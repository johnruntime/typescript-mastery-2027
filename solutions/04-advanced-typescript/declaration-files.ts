import assert from "node:assert/strict";

// The signature a `clamp.d.ts` would declare, implemented here so it can be tested.
const clamp: (value: number, min: number, max: number) => number = (value, min, max) =>
  Math.min(Math.max(value, min), max);

assert.equal(clamp(10, 0, 5), 5);
