import Fastify, { type FastifyInstance, type FastifyServerOptions } from "fastify";
import { toResponse } from "../errors.ts";
import { createTaskSchema, idSchema, pageSchema, updateTaskSchema } from "../tasks/schema.ts";
import type { TaskService } from "../tasks/service.ts";

export function createApp(tasks: TaskService, options: FastifyServerOptions = {}): FastifyInstance {
  const app = Fastify({ bodyLimit: 10_240, ...options });

  app.setErrorHandler((error, request, reply) => {
    const { status, body } = toResponse(error);
    if (status >= 500) request.log.error({ err: error }, "unhandled error");
    return reply.status(status).send(body);
  });
  app.setNotFoundHandler((_request, reply) =>
    reply.status(404).send({ error: { code: "not_found", message: "Route not found" } }),
  );

  app.get("/health", async () => ({ status: "ok" }));
  app.get("/tasks", async (request) => tasks.list(pageSchema.parse(request.query)));
  app.get("/tasks/:id", async (request) => tasks.get(idSchema.parse(request.params).id));
  app.post("/tasks", async (request, reply) => {
    const task = await tasks.create(createTaskSchema.parse(request.body).title);
    return reply.status(201).header("location", `/tasks/${task.id}`).send(task);
  });
  app.patch("/tasks/:id", async (request) => {
    const { id } = idSchema.parse(request.params);
    return tasks.setDone(id, updateTaskSchema.parse(request.body).done);
  });
  app.delete("/tasks/:id", async (request, reply) => {
    await tasks.remove(idSchema.parse(request.params).id);
    return reply.status(204).send();
  });

  return app;
}
