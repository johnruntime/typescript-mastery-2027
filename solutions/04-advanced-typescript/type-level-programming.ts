import assert from "node:assert/strict";

type Length<T extends unknown[]> = T["length"];
type Reverse<T extends unknown[]> = T extends [infer H, ...infer R] ? [...Reverse<R>, H] : [];

const size: Length<[1, 2, 3]> = 3;
const reversed: Reverse<[1, 2, 3]> = [3, 2, 1];
assert.equal(size, reversed.length);
