import express, { type Express } from "express";
import { AppError } from "../errors.ts";
import { createTaskSchema, idSchema, pageSchema, updateTaskSchema } from "../tasks/schema.ts";
import type { TaskService } from "../tasks/service.ts";
import { errorHandler, requestLogger, type Logger } from "./middleware.ts";

// A factory with injected dependencies: tests can build an app without opening a fixed port.
export function createApp(tasks: TaskService, logger: Logger): Express {
  const app = express();
  app.disable("x-powered-by");
  app.use(requestLogger(logger));
  app.use(express.json({ limit: "10kb" }));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });
  app.get("/tasks", async (req, res) => {
    res.json(await tasks.list(pageSchema.parse(req.query)));
  });
  app.get("/tasks/:id", async (req, res) => {
    res.json(await tasks.get(idSchema.parse(req.params).id));
  });
  app.post("/tasks", async (req, res) => {
    const task = await tasks.create(createTaskSchema.parse(req.body).title);
    res.status(201).location(`/tasks/${task.id}`).json(task);
  });
  app.patch("/tasks/:id", async (req, res) => {
    const { id } = idSchema.parse(req.params);
    res.json(await tasks.setDone(id, updateTaskSchema.parse(req.body).done));
  });
  app.delete("/tasks/:id", async (req, res) => {
    await tasks.remove(idSchema.parse(req.params).id);
    res.status(204).end();
  });

  app.use(() => {
    throw new AppError(404, "not_found", "Route not found");
  });
  app.use(errorHandler(logger)); // error handlers go last
  return app;
}
