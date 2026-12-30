import assert from "node:assert/strict";
import { test } from "node:test";
import { createLedger } from "../src/ledger.ts";

test("ledger balances and is idempotent", () => {
  const ledger = createLedger();
  const sale = [
    { account: "buyer", cents: -1000 },
    { account: "seller", cents: 970 },
    { account: "fees", cents: 30 },
  ];
  assert.equal(ledger.post("pay-1", sale), "posted");
  assert.equal(ledger.post("pay-1", sale), "duplicate");
  assert.equal(ledger.balance("seller"), 970);
  assert.throws(() => ledger.post("pay-2", [sale[0]!, sale[1]!]), /balance/);
  assert.throws(
    () =>
      ledger.post("pay-1", [
        { account: "a", cents: -1 },
        { account: "b", cents: 1 },
      ]),
    /different/,
  );
});
