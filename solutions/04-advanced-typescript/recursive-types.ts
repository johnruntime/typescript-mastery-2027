import assert from "node:assert/strict";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function countStrings(value: Json): number {
  if (typeof value === "string") return 1;
  if (value === null || typeof value !== "object") return 0;
  return Object.values(value).reduce<number>((total, item) => total + countStrings(item), 0);
}

assert.equal(countStrings({ a: "x", b: ["y", 1, null] }), 2);
