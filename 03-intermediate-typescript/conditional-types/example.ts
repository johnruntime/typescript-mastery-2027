import assert from "node:assert/strict";

type ElementOf<T> = T extends readonly (infer E)[] ? E : T;
type ToArray<T> = T extends unknown ? T[] : never;
type ToArrayWhole<T> = [T] extends [unknown] ? T[] : never;

const element: ElementOf<string[]> = "a";
const separate: ToArray<string | number> = [1, 2];
const mixed: ToArrayWhole<string | number> = [1, "a"];

export function mistake(): void {
  // @ts-expect-error: distributed arrays cannot mix types
  const bad: ToArray<string | number> = [1, "a"];
  void bad;
}
assert.equal(element, "a");
assert.equal(separate.length + mixed.length, 4);
console.log("conditional-types: ok");
