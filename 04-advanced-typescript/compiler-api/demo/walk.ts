// Classic Compiler API (TypeScript 6.x): list the functions declared in some source text.
import assert from "node:assert/strict";
import ts from "typescript";

const source = ts.createSourceFile(
  "sample.ts",
  "export function add(a: number, b: number) { return a + b; } function helper() {}",
  ts.ScriptTarget.Latest,
  true,
);

const names: string[] = [];
function visit(node: ts.Node): void {
  if (ts.isFunctionDeclaration(node) && node.name) names.push(node.name.text);
  ts.forEachChild(node, visit);
}
visit(source);

assert.deepEqual(names, ["add", "helper"]);
console.log(names.join(", "));
