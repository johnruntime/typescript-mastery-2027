import assert from "node:assert/strict";

type Length = `${number}px` | `${number}rem`;

const gaps: Length[] = ["12px", "2rem"];
export function mistake(): void {
  // @ts-expect-error: unit is missing
  gaps.push("12");
}
assert.equal(gaps.length, 2);
