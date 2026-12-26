import assert from "node:assert/strict";

type Nullable<T> = { [K in keyof T]: T[K] | null };

const row: Nullable<{ id: number; name: string }> = { id: 1, name: null };
assert.equal(row.name, null);
