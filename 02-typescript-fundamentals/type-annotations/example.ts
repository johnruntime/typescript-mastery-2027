import assert from "node:assert/strict";

let count = 0;
count += 1;
const names: string[] = [];
names.push("Hina");

export function mistakes(): void {
  // @ts-expect-error: count was inferred as number
  count = "one";
  // @ts-expect-error: only strings are allowed
  names.push(5);
}

assert.equal(count, 1);
assert.deepEqual(names, ["Hina"]);
console.log("annotations: ok");
