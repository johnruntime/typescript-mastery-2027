import { AppError } from "../errors.ts";
import type { TaskRepository } from "./repository.ts";
import type { Page, Task } from "./schema.ts";

const notFound = () => new AppError(404, "not_found", "Task not found");

export class TaskService {
  readonly #repository: TaskRepository;

  constructor(repository: TaskRepository) {
    this.#repository = repository;
  }

  list(page: Page): Promise<Task[]> {
    return this.#repository.list(page);
  }
  async get(id: number): Promise<Task> {
    const task = await this.#repository.find(id);
    if (!task) throw notFound();
    return task;
  }
  create(title: string): Promise<Task> {
    return this.#repository.create(title);
  }
  async setDone(id: number, done: boolean): Promise<Task> {
    const task = await this.get(id);
    return this.#repository.save({ ...task, done });
  }
  async remove(id: number): Promise<void> {
    if (!(await this.#repository.remove(id))) throw notFound();
  }
}
