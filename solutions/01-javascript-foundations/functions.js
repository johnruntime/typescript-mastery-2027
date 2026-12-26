import assert from "node:assert/strict";

const sum = (...numbers) => numbers.reduce((total, n) => total + n, 0);

function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

assert.equal(sum(), 0);
assert.equal(sum(1, 2, 3), 6);
let calls = 0;
const init = once(() => ++calls);
init();
init();
assert.equal(calls, 1);
