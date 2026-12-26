import assert from "node:assert/strict";

type Unwrap<T> = T extends Promise<infer V> ? V : T;

const value: Unwrap<Promise<number>> = await Promise.resolve(5);
assert.equal(value, 5);
