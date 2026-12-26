import assert from "node:assert/strict";

const { stripTypeScriptTypes } = await import("node:module");

// A wrong type is removed without complaint.
assert.ok(stripTypeScriptTypes('const n: number = "x";').includes('"x"'));
