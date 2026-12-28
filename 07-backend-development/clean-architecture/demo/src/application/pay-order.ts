import { pay, type Order } from "../domain/order.ts";

// Ports: what this use case needs from the outside world.
export interface Orders {
  find(id: string): Promise<Order | undefined>;
  save(order: Order): Promise<void>;
}
export interface Payments {
  charge(input: { orderId: string; cents: number; idempotencyKey: string }): Promise<boolean>;
}

export type PayResult = { ok: true } | { ok: false; reason: "not_found" | "paid" | "declined" };

export function makePayOrder(orders: Orders, payments: Payments) {
  return async (id: string): Promise<PayResult> => {
    const order = await orders.find(id);
    if (!order) return { ok: false, reason: "not_found" };
    if (order.status === "paid") return { ok: false, reason: "paid" };

    // A stable key lets the provider ignore a repeated charge after a crash or retry.
    const charged = await payments.charge({
      orderId: order.id,
      cents: order.cents,
      idempotencyKey: `order-${order.id}`,
    });
    if (!charged) return { ok: false, reason: "declined" };

    await orders.save(pay(order));
    return { ok: true };
  };
}
