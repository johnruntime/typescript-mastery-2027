import assert from "node:assert/strict";

type Events = "create" | "delete";
type Handlers = { [E in Events as `on${Capitalize<E>}`]: () => string };

const handlers: Handlers = { onCreate: () => "created", onDelete: () => "deleted" };
assert.equal(handlers.onCreate(), "created");

const userPath = (id: number): `/users/${number}` => `/users/${id}`;
assert.equal(userPath(7), "/users/7");
console.log("template-literal-types: ok");
