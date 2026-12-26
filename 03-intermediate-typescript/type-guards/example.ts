import assert from "node:assert/strict";

type User = { name: string };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" && value !== null && "name" in value && typeof value.name === "string"
  );
}

function assertUser(value: unknown): asserts value is User {
  if (!isUser(value)) throw new TypeError("not a user");
}

const data: unknown = JSON.parse('{"name":"Ayla"}');
assertUser(data);
assert.equal(data.name, "Ayla");
assert.equal(isUser({ name: 1 }), false);
assert.throws(() => assertUser(null), TypeError);

const found: number[] = [1, undefined, 2].filter((n) => n !== undefined);
assert.deepEqual(found, [1, 2]);
console.log("type-guards: ok");
