import assert from "node:assert/strict";

const last = <T>(items: readonly T[]): T | undefined => items.at(-1);

assert.equal(last([1, 2]), 2);
assert.equal(last([]), undefined);
