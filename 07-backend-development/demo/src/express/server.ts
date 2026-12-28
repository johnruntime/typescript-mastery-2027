import { pino } from "pino";
import { loadConfig } from "../config.ts";
import { onShutdown } from "../shutdown.ts";
import { MemoryTaskRepository } from "../tasks/repository.ts";
import { TaskService } from "../tasks/service.ts";
import { createApp } from "./app.ts";

const config = loadConfig();
const logger = pino({ level: config.LOG_LEVEL });
const app = createApp(new TaskService(new MemoryTaskRepository()), logger);

const server = app.listen(config.PORT, (error) => {
  if (error) {
    logger.error({ err: error }, "could not start");
    process.exit(1);
  }
  logger.info({ port: config.PORT }, "listening");
});

onShutdown(
  () =>
    new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    }),
);
