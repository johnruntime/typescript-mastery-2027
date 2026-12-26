import assert from "node:assert/strict";

function describe(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function addCents(a, b) {
  return (Math.round(a * 100) + Math.round(b * 100)) / 100;
}

assert.equal(describe(null), "null");
assert.equal(describe([]), "array");
assert.equal(describe(1), "number");
assert.equal(addCents(0.1, 0.2), 0.3);
