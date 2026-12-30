// Strategy: interchangeable algorithms behind one signature.
export type Shipping = (weightKg: number) => number;

export const shipping = {
  standard: (kg) => 500 + 100 * kg,
  express: (kg) => 1500 + 250 * kg,
  pickup: () => 0,
} satisfies Record<string, Shipping>;

// Factory: one place turns untrusted input into an implementation.
export type ShippingMethod = keyof typeof shipping;

export function shippingFor(name: string): Shipping {
  if (!Object.hasOwn(shipping, name)) throw new RangeError(`Unknown shipping method: ${name}`);
  return shipping[name as ShippingMethod];
}
