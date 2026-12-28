import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "../src/express/app.ts";
import { MemoryTaskRepository } from "../src/tasks/repository.ts";
import { TaskService } from "../src/tasks/service.ts";
import { checkTaskApi } from "./contract.ts";

const silent = { info: () => {}, error: () => {} };

test("Express task API", async (t) => {
  const app = createApp(new TaskService(new MemoryTaskRepository()), silent);
  const server = app.listen(0);
  t.after(() => server.close());
  await once(server, "listening");
  const address = server.address();
  assert.ok(typeof address === "object" && address !== null);

  await checkTaskApi(async (method, path, body) => {
    const response = await fetch(`http://127.0.0.1:${address.port}${path}`, {
      method,
      ...(body === undefined ? {} : { body, headers: { "content-type": "application/json" } }),
    });
    const text = await response.text();
    return { status: response.status, body: text ? JSON.parse(text) : null };
  });
});

test("unexpected errors are hidden from clients and logged", async (t) => {
  const repository = new MemoryTaskRepository();
  repository.list = async () => {
    throw new Error("password=secret");
  };
  const logged: object[] = [];
  const app = createApp(new TaskService(repository), {
    info: () => {},
    error: (data) => logged.push(data),
  });
  const server = app.listen(0);
  t.after(() => server.close());
  await once(server, "listening");
  const address = server.address();
  assert.ok(typeof address === "object" && address !== null);

  const response = await fetch(`http://127.0.0.1:${address.port}/tasks`);
  assert.equal(response.status, 500);
  assert.ok(!(await response.text()).includes("secret"));
  assert.equal(logged.length, 1);
});
