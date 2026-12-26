import assert from "node:assert/strict";

import { double } from "#lib/math.ts";

assert.equal(double(4), 8);
console.log("module-resolution: ok");
