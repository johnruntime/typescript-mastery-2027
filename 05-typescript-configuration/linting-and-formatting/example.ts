import assert from "node:assert/strict";

const save = async (): Promise<string> => "saved";

assert.equal(await save(), "saved"); // awaited, so failures are not lost
console.log("linting-and-formatting: ok");
