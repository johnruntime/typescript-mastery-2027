import assert from "node:assert/strict";

const { stripTypeScriptTypes } = await import("node:module");

const output = stripTypeScriptTypes('const greeting: string = "hi";');
assert.ok(!output.includes(": string"));
assert.ok(output.includes('"hi"'));
console.log("bundlers: ok");
