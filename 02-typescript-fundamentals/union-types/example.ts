import assert from "node:assert/strict";

function describe(value: string | string[] | Date): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.join("+");
  return value.toISOString();
}
assert.equal(describe(["a", "b"]), "a+b");
assert.equal(describe(new Date(0)), "1970-01-01T00:00:00.000Z");

const fromServer = JSON.parse('{"total":"5"}') as { total: number };
assert.equal(typeof fromServer.total, "string"); // the assertion lied

const theme = { primary: "blue", size: 4 } satisfies Record<string, string | number>;
assert.equal(theme.primary.toUpperCase(), "BLUE"); // still known to be a string
console.log("unions: ok");
