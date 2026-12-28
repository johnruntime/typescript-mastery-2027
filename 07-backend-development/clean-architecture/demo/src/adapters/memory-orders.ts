import type { Orders } from "../application/pay-order.ts";
import type { Order } from "../domain/order.ts";

export function memoryOrders(initial: readonly Order[]): Orders {
  const data = new Map(initial.map((order) => [order.id, order]));
  return {
    find: async (id) => data.get(id),
    save: async (order) => {
      data.set(order.id, order);
    },
  };
}
