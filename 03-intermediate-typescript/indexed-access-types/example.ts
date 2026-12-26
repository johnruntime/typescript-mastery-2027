import assert from "node:assert/strict";

type Order = { id: string; lines: { sku: string; qty: number }[] };
type Line = Order["lines"][number];

const sizes = ["s", "m", "l"] as const;
type Size = (typeof sizes)[number];

const line: Line = { sku: "A1", qty: 2 };
const size: Size = "m";
assert.ok(sizes.includes(size));
assert.equal(line.qty, 2);
console.log("indexed-access-types: ok");
