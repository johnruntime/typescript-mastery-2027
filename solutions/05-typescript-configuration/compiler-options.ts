import assert from "node:assert/strict";

const outputs = [".js", ".js.map", ".d.ts"].map((ext) => `index${ext}`);

assert.deepEqual(outputs, ["index.js", "index.js.map", "index.d.ts"]);
