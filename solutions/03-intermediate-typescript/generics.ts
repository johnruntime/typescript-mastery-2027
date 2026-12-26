import assert from "node:assert/strict";

function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

assert.deepEqual(pluck([{ id: 1 }, { id: 2 }], "id"), [1, 2]);
