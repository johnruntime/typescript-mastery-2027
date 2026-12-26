import assert from "node:assert/strict";

const get = <T, K extends keyof T>(obj: T, key: K): T[K] => obj[key];

assert.equal(get({ a: 1 }, "a"), 1);
