import { test } from "node:test";
import { createApp } from "../src/fastify/app.ts";
import { MemoryTaskRepository } from "../src/tasks/repository.ts";
import { TaskService } from "../src/tasks/service.ts";
import { checkTaskApi } from "./contract.ts";

test("Fastify task API", async (t) => {
  const app = createApp(new TaskService(new MemoryTaskRepository()));
  t.after(() => app.close());

  await checkTaskApi(async (method, url, body) => {
    const response = await app.inject({
      method: method as "GET" | "POST" | "PATCH" | "DELETE",
      url,
      ...(body === undefined
        ? {}
        : { payload: body, headers: { "content-type": "application/json" } }),
    });
    return { status: response.statusCode, body: response.body ? response.json() : null };
  });
});
