import assert from "node:assert/strict";

const options = { ...{ strict: true, sourceMap: false }, ...{ sourceMap: true } };

assert.equal(options.strict, true);
assert.equal(options.sourceMap, true);
