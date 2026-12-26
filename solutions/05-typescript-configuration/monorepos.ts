import assert from "node:assert/strict";

const packages = ["app", "core", "utils"];
assert.equal(new Set(packages).size, 3);
