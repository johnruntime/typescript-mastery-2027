import assert from "node:assert/strict";

const parse = (text: string): unknown => JSON.parse(text);

assert.deepEqual(parse("[1]"), [1]);
