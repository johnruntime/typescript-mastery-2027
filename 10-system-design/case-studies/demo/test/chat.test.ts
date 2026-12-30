import assert from "node:assert/strict";
import { test } from "node:test";
import { createConversation } from "../src/chat.ts";

test("chat ordering, resend and catch-up", () => {
  const chat = createConversation(new Set(["a", "b"]));
  const first = chat.send("a", "1", "hi");
  assert.equal(chat.send("a", "1", "hi"), first);
  chat.send("b", "1", "hello");
  assert.deepEqual(
    chat.since("a", 1).map((m) => m.seq),
    [2],
  );
  assert.throws(() => chat.send("x", "1", "no"), /member/);
  assert.throws(() => chat.since("x", 0), /member/);
});
