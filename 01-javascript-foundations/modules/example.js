import assert from "node:assert/strict";
import { count, increment } from "./counter.js";

assert.equal(count, 0);
increment();
assert.equal(count, 1); // live binding

const lazy = await import("./counter.js");
assert.equal(lazy.count, 1); // same module instance

console.log("modules: ok");
