import assert from "node:assert/strict";
import { test } from "node:test";
import { memoryOrders } from "../src/adapters/memory-orders.ts";
import { makePayOrder } from "../src/application/pay-order.ts";

const order = { id: "1", cents: 500, status: "pending" } as const;

test("pays once", async () => {
  const keys: string[] = [];
  const payOrder = makePayOrder(memoryOrders([order]), {
    charge: async ({ idempotencyKey }) => (keys.push(idempotencyKey), true),
  });
  assert.deepEqual(await payOrder("1"), { ok: true });
  assert.deepEqual(await payOrder("1"), { ok: false, reason: "paid" });
  assert.deepEqual(await payOrder("2"), { ok: false, reason: "not_found" });
  assert.deepEqual(keys, ["order-1"]);
});

test("a declined charge leaves the order pending", async () => {
  const orders = memoryOrders([order]);
  const payOrder = makePayOrder(orders, { charge: async () => false });
  assert.deepEqual(await payOrder("1"), { ok: false, reason: "declined" });
  assert.equal((await orders.find("1"))?.status, "pending");
});
