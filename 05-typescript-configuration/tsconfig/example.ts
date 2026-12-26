import assert from "node:assert/strict";

type Config = { extends?: string; compilerOptions: Record<string, unknown> };

const merge = (base: Config, child: Config): Config => ({
  compilerOptions: { ...base.compilerOptions, ...child.compilerOptions },
});

const result = merge(
  { compilerOptions: { strict: true, target: "es2024" } },
  { extends: "./base.json", compilerOptions: { target: "es2025" } },
);
assert.deepEqual(result.compilerOptions, { strict: true, target: "es2025" });
console.log("tsconfig: ok");
