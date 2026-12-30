import assert from "node:assert/strict";
import { test } from "node:test";
import { createPlanner, isQuiet } from "../src/notifications.ts";

test("preferences, quiet hours and duplicates", () => {
  assert.equal(isQuiet(23, { from: 22, to: 7 }), true);
  assert.equal(isQuiet(12, { from: 22, to: 7 }), false);

  const plan = createPlanner(
    new Map([["u", { channels: ["email"], quietHours: { from: 22, to: 7 } }]]),
  );
  const request = { id: "n1", userId: "u", urgent: false };
  assert.equal(plan(request, 23).action, "defer");
  assert.equal(plan(request, 8).action, "send");
  assert.equal(plan(request, 8).action, "drop");
  assert.equal(plan({ id: "n2", userId: "u", urgent: true }, 23).action, "send");
  assert.equal(plan({ id: "n3", userId: "nobody", urgent: true }, 9).action, "drop");
});
