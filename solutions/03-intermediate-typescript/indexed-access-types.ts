import assert from "node:assert/strict";

const currencies = ["USD", "EUR", "PKR"] as const;
type Currency = (typeof currencies)[number];

const isCurrency = (value: string): value is Currency =>
  (currencies as readonly string[]).includes(value); // widening only, safe

assert.equal(isCurrency("PKR"), true);
assert.equal(isCurrency("XXX"), false);
