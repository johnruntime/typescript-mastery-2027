import assert from "node:assert/strict";
import { test } from "node:test";
import { createInventory } from "../src/inventory.ts";

test("reservations prevent overselling and expire", () => {
  let time = 0;
  const inventory = createInventory({ book: 2 }, () => time);
  assert.equal(inventory.reserve("o1", "book", 2, 100), true);
  assert.equal(inventory.reserve("o1", "book", 2, 100), true);
  assert.equal(inventory.reserve("o2", "book", 1, 100), false);
  time = 100;
  assert.equal(inventory.confirm("o1"), false);
  assert.equal(inventory.reserve("o2", "book", 1, 100), true);
  assert.equal(inventory.confirm("o2"), true);
  assert.equal(inventory.available("book"), 1);
});
