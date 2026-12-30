import assert from "node:assert/strict";
import { test } from "node:test";
import { createProjectStore } from "../src/tenancy.ts";

test("tenants are isolated and limited", () => {
  const store = createProjectStore();
  const a = store({ tenantId: "a", plan: "free" });
  const b = store({ tenantId: "b", plan: "free" });
  const secret = a.create("secret");
  assert.equal(b.find(secret.id), undefined);
  assert.deepEqual(b.list(), []);
  a.create("two");
  assert.throws(() => a.create("three"), /limit/);
  assert.equal(b.create("own").tenantId, "b");
});
