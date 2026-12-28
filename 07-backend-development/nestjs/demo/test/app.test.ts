import assert from "node:assert/strict";
import { test } from "node:test";
import { createApp } from "../src/create-app.js";

test("NestJS task API", async (t) => {
  const app = await createApp({ logger: false });
  t.after(() => app.close());
  await app.listen(0, "127.0.0.1");
  const url = await app.getUrl();
  const post = (body: object) =>
    fetch(`${url}/tasks`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });

  const created = await post({ title: " Nest " });
  assert.equal(created.status, 201);
  assert.deepEqual(await created.json(), { id: 1, title: "Nest" });
  assert.equal((await post({ title: "" })).status, 400);
  assert.equal((await post({ title: "a", admin: true })).status, 400);
  assert.equal((await fetch(`${url}/tasks/1`)).status, 200);
  assert.equal((await fetch(`${url}/tasks/9`)).status, 404);
  assert.equal((await fetch(`${url}/tasks/abc`)).status, 400);
});
