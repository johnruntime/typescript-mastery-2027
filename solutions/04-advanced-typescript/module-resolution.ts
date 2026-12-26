import assert from "node:assert/strict";

const resolved = import.meta.resolve("node:fs");

assert.equal(resolved, "node:fs");
