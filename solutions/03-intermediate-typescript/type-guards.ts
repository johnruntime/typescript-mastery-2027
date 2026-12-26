import assert from "node:assert/strict";

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

assert.equal(isStringArray(["a"]), true);
assert.equal(isStringArray(["a", 1]), false);
assert.equal(isStringArray("a"), false);
