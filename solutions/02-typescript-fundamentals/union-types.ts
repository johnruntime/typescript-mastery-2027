import assert from "node:assert/strict";

function formatId(id: string | number): string {
  return typeof id === "string" ? id.toUpperCase() : String(id).padStart(6, "0");
}

assert.equal(formatId("ab"), "AB");
assert.equal(formatId(42), "000042");
