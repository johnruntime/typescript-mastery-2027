import { taskSchema, type Task } from "./schema";

export class ApiError extends Error {
  readonly status: number;
  constructor(status: number) {
    super(`Request failed with status ${status}`);
    this.status = status;
  }
}

export async function fetchTasks(
  url = "/api/tasks",
  fetcher: typeof fetch = fetch,
): Promise<Task[]> {
  const response = await fetcher(url);
  if (!response.ok) throw new ApiError(response.status);
  const body: unknown = await response.json();
  return taskSchema.array().parse(body); // never trust the network
}
