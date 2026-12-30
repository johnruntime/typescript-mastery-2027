type Hold = { sku: string; quantity: number; expiresAt: number };

// Stock is held during checkout, then confirmed by payment or released by expiry.
export function createInventory(initial: Record<string, number>, now: () => number = Date.now) {
  const stock = new Map(Object.entries(initial));
  const holds = new Map<string, Hold>();

  const held = (sku: string) => {
    let total = 0;
    for (const [id, hold] of holds) {
      if (hold.expiresAt <= now()) holds.delete(id);
      else if (hold.sku === sku) total += hold.quantity;
    }
    return total;
  };
  const available = (sku: string) => (stock.get(sku) ?? 0) - held(sku);

  return {
    available,
    reserve(orderId: string, sku: string, quantity: number, ttlMs: number): boolean {
      if (!Number.isInteger(quantity) || quantity < 1) throw new RangeError("Invalid quantity");
      held(sku); // drop expired holds first
      if (holds.has(orderId)) return true; // a retried request
      if (available(sku) < quantity) return false;
      holds.set(orderId, { sku, quantity, expiresAt: now() + ttlMs });
      return true;
    },
    confirm(orderId: string): boolean {
      const hold = holds.get(orderId);
      if (!hold || hold.expiresAt <= now()) return false;
      stock.set(hold.sku, (stock.get(hold.sku) ?? 0) - hold.quantity);
      holds.delete(orderId);
      return true;
    },
  };
}
