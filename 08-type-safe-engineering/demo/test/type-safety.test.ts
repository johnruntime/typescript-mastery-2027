import assert from "node:assert/strict";
import { test } from "node:test";
import { z } from "zod";
import { createClient } from "../src/client.ts";
import { contract } from "../src/contract.ts";
import { parseEnv } from "../src/env.ts";
import { orderIdSchema, userIdSchema, type UserId } from "../src/ids.ts";
import { userRowSchema } from "../src/rows.ts";
import { createHandler } from "../src/server.ts";

const handler = createHandler({
  createUser: async ({ name }) => ({
    id: "u_1",
    name,
    createdAt: "2027-01-01T00:00:00Z",
    passwordHash: "must never be sent",
  }),
  getUser: async () => null,
});

test("end to end through the shared contract", async () => {
  const call = createClient("http://api.test", handler);

  const created = await call("createUser", { name: "  Sana " });
  assert.ok(created.ok);
  assert.equal(created.value.name, "Sana");
  assert.ok(!("passwordHash" in created.value));

  const missing = await call("getUser", { id: userIdSchema.parse("u_9") });
  assert.deepEqual(missing, { ok: false, error: { kind: "http", status: 404 } });
});

test("bad input is stopped at the server", async () => {
  const response = await handler(
    new Request("http://api.test/users", { method: "POST", body: '{"name":"a","admin":true}' }),
  );
  assert.equal(response.status, 400);
});

test("the client reports wrong responses and network failures", async () => {
  const wrong = createClient("http://api.test", async () => Response.json({ id: 1 }));
  const offline = createClient("http://api.test", async () => {
    throw new TypeError("offline");
  });
  assert.deepEqual(await wrong("createUser", { name: "a" }), {
    ok: false,
    error: { kind: "invalid_response" },
  });
  assert.deepEqual(await offline("createUser", { name: "a" }), {
    ok: false,
    error: { kind: "network" },
  });
});

test("environment validation", () => {
  const env = parseEnv({ DATABASE_URL: "postgres://localhost/db", DEBUG: "false" });
  assert.deepEqual([env.PORT, env.DEBUG], [3000, false]);
  assert.throws(() => parseEnv({ PORT: "abc" }), /DATABASE_URL/);
});

test("database rows and branded ids", () => {
  const row = { user_id: "u_1", full_name: "A", created_at: new Date(0) };
  assert.equal(userRowSchema.parse(row).createdAt, "1970-01-01T00:00:00.000Z");
  assert.equal(userRowSchema.safeParse({ ...row, created_at: "yesterday" }).success, false);
  assert.equal(orderIdSchema.safeParse("u_1").success, false);

  const useUser = (id: UserId) => id;
  const typeOnly = () => {
    // @ts-expect-error: an order id is not a user id
    useUser(orderIdSchema.parse("o_1"));
    // @ts-expect-error: a plain string has not been validated
    useUser("u_1");
  };
  assert.equal(typeof typeOnly, "function");
});

test("one schema also produces JSON Schema", () => {
  const schema = z.toJSONSchema(contract.createUser.input, { io: "input" });
  assert.equal(schema.type, "object");
  assert.deepEqual(schema.required, ["name"]);
});
