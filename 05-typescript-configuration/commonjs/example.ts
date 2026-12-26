import assert from "node:assert/strict";

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const legacy: unknown = require("./legacy.cjs");

assert.ok(typeof legacy === "object" && legacy !== null && "add" in legacy);
assert.ok(typeof legacy.add === "function");
assert.equal(legacy.add(2, 3), 5);
console.log("commonjs: ok");
