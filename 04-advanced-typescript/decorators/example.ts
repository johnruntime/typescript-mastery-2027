import assert from "node:assert/strict";

// The same idea as a method decorator, written as a plain higher-order function.
const calls: string[] = [];
const logged =
  <A extends unknown[], R>(name: string, fn: (...args: A) => R) =>
  (...args: A): R => {
    calls.push(name);
    return fn(...args);
  };

const add = logged("add", (a: number, b: number) => a + b);
assert.equal(add(1, 2), 3);
assert.deepEqual(calls, ["add"]);
console.log("decorators: ok");
