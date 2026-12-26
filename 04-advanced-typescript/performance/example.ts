import assert from "node:assert/strict";

// Tail position recursion with an accumulator lets the compiler go much deeper.
type Repeat<N extends number, Acc extends 0[] = []> = Acc["length"] extends N
  ? Acc
  : Repeat<N, [...Acc, 0]>;

const length: Repeat<500>["length"] = 500;
assert.equal(length, 500);
console.log("performance: ok");
