// Aggregate: all changes go through the root, which protects the rules.
import { Money } from "./money.ts";

export type OrderPlaced = { type: "order.placed"; orderId: string; totalCents: number };
type Line = { sku: string; unitPrice: Money; quantity: number };

export class Order {
  readonly id: string;
  #lines: Line[] = [];
  #events: OrderPlaced[] = [];
  #placed = false;

  constructor(id: string) {
    this.id = id;
  }

  addLine(sku: string, unitPrice: Money, quantity: number): void {
    if (this.#placed) throw new Error("A placed order cannot change");
    unitPrice.times(quantity); // validates the quantity
    this.#lines.push({ sku, unitPrice, quantity });
  }

  get total(): Money {
    return this.#lines.reduce(
      (sum, line) => sum.add(line.unitPrice.times(line.quantity)),
      Money.of(0, "USD"),
    );
  }

  place(): void {
    if (this.#placed) throw new Error("Already placed");
    if (this.#lines.length === 0) throw new Error("An empty order cannot be placed");
    this.#placed = true;
    this.#events.push({ type: "order.placed", orderId: this.id, totalCents: this.total.cents });
  }

  // Events are collected here and published after the order is saved.
  pullEvents(): OrderPlaced[] {
    return this.#events.splice(0);
  }
}
