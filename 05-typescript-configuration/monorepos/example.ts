import assert from "node:assert/strict";

const graph: Record<string, string[]> = { app: ["core"], core: [] };

function buildOrder(name: string, seen = new Set<string>()): string[] {
  if (seen.has(name)) return [];
  seen.add(name);
  return [...(graph[name] ?? []).flatMap((dep) => buildOrder(dep, seen)), name];
}

assert.deepEqual(buildOrder("app"), ["core", "app"]);
console.log("monorepos: ok");
