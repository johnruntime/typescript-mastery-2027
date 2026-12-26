import assert from "node:assert/strict";

declare const brand: unique symbol;
type Cents = number & { readonly [brand]: "Cents" };

function cents(value: number): Cents {
  if (!Number.isSafeInteger(value) || value < 0) throw new RangeError("invalid amount");
  return value as Cents;
}

assert.equal(cents(5), 5);
assert.throws(() => cents(1.5), RangeError);
