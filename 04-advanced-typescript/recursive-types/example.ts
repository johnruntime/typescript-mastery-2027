import assert from "node:assert/strict";

type Tree = { value: number; children?: Tree[] };
type DeepReadonly<T> = T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;

const sum = (node: Tree): number =>
  node.value + (node.children ?? []).reduce((total, child) => total + sum(child), 0);

const tree: DeepReadonly<{ a: { b: number[] } }> = { a: { b: [1] } };
export function mistake(): void {
  // @ts-expect-error: nested array is read-only too
  tree.a.b.push(2);
}
assert.equal(sum({ value: 1, children: [{ value: 2, children: [{ value: 3 }] }] }), 6);
console.log("recursive-types: ok");
