import assert from "node:assert/strict";

const scores: number[] = [90, 85];
const third = scores[2]; // number | undefined
assert.equal(third, undefined);

const entry: [name: string, age: number] = ["Umar", 30];
const [name, age] = entry;
assert.equal(`${name}:${age}`, "Umar:30");

const frozen: readonly number[] = scores;
export function mistake(): void {
  // @ts-expect-error: readonly arrays have no push
  frozen.push(1);
}
console.log("arrays and tuples: ok");
