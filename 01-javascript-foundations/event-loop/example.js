import assert from "node:assert/strict";

const order = [];
const timer = new Promise((resolve) =>
  setTimeout(() => {
    order.push("task");
    resolve();
  }, 0),
);
queueMicrotask(() => order.push("microtask 1"));
Promise.resolve().then(() => order.push("microtask 2"));
order.push("sync");

await timer;
assert.deepEqual(order, ["sync", "microtask 1", "microtask 2", "task"]);

console.log("event loop: ok");
