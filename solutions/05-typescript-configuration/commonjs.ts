import assert from "node:assert/strict";

const path: string = "../../05-typescript-configuration/commonjs/legacy.cjs";
const mod = await import(path);

assert.equal(mod.default.add(1, 1), 2);
