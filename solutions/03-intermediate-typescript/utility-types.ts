import assert from "node:assert/strict";

type User = { id: number; passwordHash: string };
type PublicUser = Omit<User, "passwordHash">;

function toPublic({ passwordHash: _removed, ...rest }: User): PublicUser {
  return rest;
}

assert.deepEqual(toPublic({ id: 1, passwordHash: "x" }), { id: 1 });
