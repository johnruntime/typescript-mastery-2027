import assert from "node:assert/strict";

type Last<T extends unknown[]> = T extends [...unknown[], infer L] ? L : never;

const last: Last<[1, "two", true]> = true;
assert.equal(last, true);
