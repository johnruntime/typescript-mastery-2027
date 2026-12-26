import assert from "node:assert/strict";

function show(value: string | Date | null): string {
  if (value === null) return "none";
  if (typeof value === "string") return value.trim();
  return String(value.getUTCFullYear());
}

assert.equal(show(null), "none");
assert.equal(show(" hi "), "hi");
assert.equal(show(new Date(0)), "1970");
console.log("narrowing: ok");
