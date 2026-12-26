import assert from "node:assert/strict";

function makeAccount(balance) {
  return {
    deposit(amount) {
      if (!(amount > 0)) throw new RangeError("amount must be positive");
      balance += amount;
    },
    getBalance: () => balance,
  };
}

function memoize(fn) {
  const cache = new Map();
  return (key) => {
    if (!cache.has(key)) cache.set(key, fn(key));
    return cache.get(key);
  };
}

const account = makeAccount(10);
account.deposit(5);
assert.equal(account.getBalance(), 15);
assert.throws(() => account.deposit(-1), RangeError);
let calls = 0;
const square = memoize((n) => (calls++, n * n));
assert.equal(square(4) + square(4), 32);
assert.equal(calls, 1);
