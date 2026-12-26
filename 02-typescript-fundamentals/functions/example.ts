import assert from "node:assert/strict";

type Formatter = (value: number, currency?: string) => string;
const money: Formatter = (value, currency = "USD") => `${currency} ${value.toFixed(2)}`;
assert.equal(money(5), "USD 5.00");

function length(value: string): number;
function length(value: unknown[]): number;
function length(value: string | unknown[]): number {
  return value.length;
}
assert.equal(length("ab") + length([1]), 3);

export function mistake(): void {
  // @ts-expect-error: value must be a number
  money("5");
}
console.log("function types: ok");
