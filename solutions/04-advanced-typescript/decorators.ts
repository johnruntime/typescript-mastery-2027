import assert from "node:assert/strict";

let finished = 0;
const timed =
  <A extends unknown[], R>(fn: (...args: A) => R) =>
  (...args: A): R => {
    try {
      return fn(...args);
    } finally {
      finished += 1;
    }
  };

assert.throws(
  timed(() => {
    throw new Error("x");
  }),
);
assert.equal(finished, 1);
