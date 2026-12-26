import assert from "node:assert/strict";

const cart = {
  items: ["pen", "book"],
  count() {
    return this.items.length;
  },
  labels() {
    return this.items.map((item) => `${item} of ${this.count()}`);
  },
};

assert.equal(cart.count(), 2);
assert.deepEqual(cart.labels(), ["pen of 2", "book of 2"]);

const detached = cart.count;
assert.throws(() => detached(), TypeError);
assert.equal(detached.call({ items: [] }), 0);
assert.equal(cart.count.bind(cart)(), 2);

console.log("this: ok");
