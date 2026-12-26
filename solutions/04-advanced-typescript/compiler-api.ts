import assert from "node:assert/strict";

type Node = { kind: string; name?: string; exported?: boolean; children?: Node[] };

const exportedNames = (node: Node): string[] => [
  ...(node.exported && node.name ? [node.name] : []),
  ...(node.children ?? []).flatMap(exportedNames),
];

const tree: Node = {
  kind: "File",
  children: [
    { kind: "Function", name: "a", exported: true },
    { kind: "Function", name: "b" },
  ],
};
assert.deepEqual(exportedNames(tree), ["a"]);
