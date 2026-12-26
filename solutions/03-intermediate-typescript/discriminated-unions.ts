import assert from "node:assert/strict";

type Shape = { kind: "circle"; r: number } | { kind: "rect"; w: number; h: number };

const area = (shape: Shape): number =>
  shape.kind === "circle" ? Math.PI * shape.r ** 2 : shape.w * shape.h;

assert.equal(area({ kind: "rect", w: 2, h: 3 }), 6);
assert.ok(area({ kind: "circle", r: 1 }) > 3);
