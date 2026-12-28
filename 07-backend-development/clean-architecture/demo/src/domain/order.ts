// Business rules only: no framework, database or HTTP imports.
export type Order = { id: string; cents: number; status: "pending" | "paid" };

export function pay(order: Order): Order {
  if (order.status === "paid") throw new Error("Order is already paid");
  return { ...order, status: "paid" };
}
