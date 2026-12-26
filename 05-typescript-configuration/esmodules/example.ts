import assert from "node:assert/strict";

assert.ok(import.meta.url.startsWith("file:"));
assert.ok(import.meta.dirname.endsWith("esmodules"));

const path = await import("node:path");
assert.equal(path.posix.join("a", "b"), "a/b");
console.log("esmodules: ok");
