import assert from "node:assert/strict";
import { test } from "node:test";
import { createKeyRing } from "../src/signing-keys.ts";

test("key rotation keeps old tokens until retirement", () => {
  const ring = createKeyRing();
  const old = ring.sign("user-1");
  ring.rotate();
  assert.notEqual(ring.sign("user-1").keyId, old.keyId);
  assert.equal(ring.verify(old), true);
  assert.equal(ring.verify({ ...old, payload: "user-2" }), false);
  ring.retire(old.keyId);
  assert.equal(ring.verify(old), false);
});
