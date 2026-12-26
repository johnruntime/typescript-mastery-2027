import assert from "node:assert/strict";

const order = [];
setTimeout(() => order.push("timeout"), 0);
Promise.resolve()
  .then(() => order.push("then 1"))
  .then(() => order.push("then 2"));
order.push("log");

const yieldToEventLoop = () => new Promise((resolve) => setTimeout(resolve, 1));
await yieldToEventLoop();
assert.deepEqual(order, ["log", "then 1", "then 2", "timeout"]);
