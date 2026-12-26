import assert from "node:assert/strict";

// A tiny syntax tree, to practise the visitor pattern before using a real parser.
type Node = { kind: string; children?: Node[] };

function count(node: Node, kind: string): number {
  const own = node.kind === kind ? 1 : 0;
  return (node.children ?? []).reduce((total, child) => total + count(child, kind), own);
}

const tree: Node = { kind: "File", children: [{ kind: "Function" }, { kind: "Function" }] };
assert.equal(count(tree, "Function"), 2);
console.log("compiler-api: ok");
