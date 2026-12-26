import assert from "node:assert/strict";

const original = { name: "Sara", prefs: { theme: "dark" } };
const shallow = { ...original };
shallow.prefs.theme = "light";
assert.equal(original.prefs.theme, "light"); // nested object was shared

const deep = structuredClone(original);
deep.prefs.theme = "dark";
assert.equal(original.prefs.theme, "light");

const prices = [30, 4, 100];
assert.deepEqual(
  prices.toSorted((a, b) => a - b),
  [4, 30, 100],
);
assert.deepEqual(prices, [30, 4, 100]);
assert.equal(
  prices.find((p) => p > 500),
  undefined,
);

console.log("arrays and objects: ok");
