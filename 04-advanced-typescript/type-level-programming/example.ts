import assert from "node:assert/strict";

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

type Join<T extends string[], D extends string> = T extends [
  infer H extends string,
  ...infer R extends string[],
]
  ? R extends []
    ? H
    : `${H}${D}${Join<R, D>}`
  : "";

export type Tests = [
  Expect<Equal<Join<["a", "b", "c"], ".">, "a.b.c">>,
  Expect<Equal<Join<[], ".">, "">>,
];

const path: Join<["user", "name"], "."> = "user.name";
assert.equal(path, "user.name");
console.log("type-level-programming: ok");
