import assert from "node:assert/strict";

function size(x: string | unknown[] | Set<unknown> | null): number {
  if (x === null) return 0;
  if (x instanceof Set) return x.size;
  return x.length;
}

assert.equal(size(null), 0);
assert.equal(size("ab"), 2);
assert.equal(size(new Set([1])), 1);
