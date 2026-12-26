import assert from "node:assert/strict";

const toLength = (value: unknown): number => (typeof value === "string" ? value.length : 0);

function fail(message: string): never {
  throw new Error(message);
}

assert.equal(toLength("abc"), 3);
assert.equal(toLength(7), 0);
assert.throws(() => fail("boom"), /boom/);
