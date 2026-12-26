import assert from "node:assert/strict";

function port(value: number | null | undefined): number {
  return value ?? 3000;
}
assert.equal(port(0), 0); // || would wrongly give 3000
assert.equal(port(undefined), 3000);

const input: unknown = JSON.parse('"hello"');
export function mistake(): void {
  // @ts-expect-error: unknown must be narrowed first
  input.toUpperCase();
}
assert.equal(typeof input === "string" ? input.toUpperCase() : "", "HELLO");
console.log("primitives: ok");
