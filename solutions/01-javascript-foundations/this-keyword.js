import assert from "node:assert/strict";

const timer = {
  label: "tea",
  describe() {
    return `timer: ${this.label}`;
  },
};

const bound = timer.describe.bind(timer);
const wrapped = () => timer.describe();
const borrow = (method, target, ...args) => method.apply(target, args);

assert.equal(bound(), "timer: tea");
assert.equal(wrapped(), "timer: tea");
assert.equal(borrow(timer.describe, { label: "egg" }), "timer: egg");
