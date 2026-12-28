import { loadConfig } from "../config.ts";
import { onShutdown } from "../shutdown.ts";
import { MemoryTaskRepository } from "../tasks/repository.ts";
import { TaskService } from "../tasks/service.ts";
import { createApp } from "./app.ts";

const config = loadConfig();
const app = createApp(new TaskService(new MemoryTaskRepository()), {
  logger: { level: config.LOG_LEVEL },
});

await app.listen({ port: config.PORT, host: "0.0.0.0" });
onShutdown(() => app.close());
