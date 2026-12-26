import assert from "node:assert/strict";

declare const brand: unique symbol;
type Brand<T, B extends string> = T & { readonly [brand]: B };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function parseUserId(value: string): UserId {
  if (!/^u_\d+$/.test(value)) throw new RangeError("bad user id");
  return value as UserId; // the only place allowed to assert
}

const load = (id: UserId) => `user ${id}`;
assert.equal(load(parseUserId("u_1")), "user u_1");
assert.throws(() => parseUserId("o_1"), RangeError);
export function mistake(order: OrderId): void {
  // @ts-expect-error: an OrderId is not a UserId
  load(order);
}
console.log("structural-typing: ok");
