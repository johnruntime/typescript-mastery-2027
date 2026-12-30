import assert from "node:assert/strict";
import { test } from "node:test";
import { Money } from "../src/ddd/money.ts";
import { Order } from "../src/ddd/order.ts";
import { createBus, idempotent } from "../src/events/bus.ts";
import { clockFromEpoch } from "../src/patterns/adapter.ts";
import { createContainer } from "../src/patterns/container.ts";
import { Subject } from "../src/patterns/observer.ts";
import { shippingFor } from "../src/patterns/strategy.ts";
import { EmailSender, Notifier, SmsSender } from "../src/solid/notifications.ts";

test("SOLID: senders are substitutable", async () => {
  const email = new EmailSender();
  const sms = new SmsSender();
  await new Notifier([email, sms]).notify("a", "hi");
  assert.deepEqual([email.sent, sms.sent], [["email:a:hi"], ["sms:a:hi"]]);
});

test("strategy, factory, observer and adapter", () => {
  assert.equal(shippingFor("standard")(2), 700);
  assert.throws(() => shippingFor("toString"), RangeError);

  const subject = new Subject<number>();
  const seen: number[] = [];
  const stop = subject.subscribe((n) => seen.push(n));
  subject.publish(1);
  stop();
  subject.publish(2);
  assert.deepEqual(seen, [1]);

  assert.equal(
    clockFromEpoch({ epochSeconds: () => 60 })
      .now()
      .getTime(),
    60_000,
  );
});

test("container builds once and detects cycles", () => {
  const container = createContainer<{ url: string; client: { url: string } }>({
    url: () => "db://local",
    client: (get) => ({ url: get("url") }),
  });
  assert.equal(container.get("client"), container.get("client"));

  const cyclic = createContainer<{ a: number; b: number }>({
    a: (get) => get("b"),
    b: (get) => get("a"),
  });
  assert.throws(() => cyclic.get("a"), /Circular/);
});

test("domain rules live in the aggregate", () => {
  const order = new Order("o1");
  assert.throws(() => order.place(), /empty/);
  order.addLine("pen", Money.of(150, "USD"), 2);
  order.place();
  assert.equal(order.total.cents, 300);
  assert.throws(() => order.addLine("x", Money.of(1, "USD"), 1), /cannot change/);
  assert.deepEqual(order.pullEvents(), [{ type: "order.placed", orderId: "o1", totalCents: 300 }]);
  assert.deepEqual(order.pullEvents(), []);
  assert.throws(() => Money.of(1, "USD").add(Money.of(1, "EUR")), /Currencies/);
});

test("events: retry, deduplicate and dead-letter", async () => {
  const bus = createBus();
  let emails = 0;
  let attempts = 0;
  bus.subscribe(
    "order.placed",
    idempotent(async () => {
      if (++attempts === 1) throw new Error("temporary");
      emails++;
    }),
  );
  bus.subscribe("poison", async () => {
    throw new Error("always");
  });

  const event = { id: "e1", type: "order.placed", data: {} };
  await bus.publish(event);
  await bus.publish(event);
  await bus.publish({ id: "e2", type: "poison", data: {} });
  assert.deepEqual([emails, attempts, bus.deadLetters.length], [1, 2, 1]);
});
