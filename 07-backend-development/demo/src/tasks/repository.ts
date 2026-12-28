import type { Page, Task } from "./schema.ts";

// The service depends on this interface, so a database can replace the memory version.
export interface TaskRepository {
  list(page: Page): Promise<Task[]>;
  find(id: number): Promise<Task | undefined>;
  create(title: string): Promise<Task>;
  save(task: Task): Promise<Task>;
  remove(id: number): Promise<boolean>;
}

export class MemoryTaskRepository implements TaskRepository {
  #tasks = new Map<number, Task>();
  #nextId = 1;

  async list({ limit, offset }: Page): Promise<Task[]> {
    return [...this.#tasks.values()].slice(offset, offset + limit);
  }
  async find(id: number): Promise<Task | undefined> {
    return this.#tasks.get(id);
  }
  async create(title: string): Promise<Task> {
    const task = { id: this.#nextId++, title, done: false };
    this.#tasks.set(task.id, task);
    return task;
  }
  async save(task: Task): Promise<Task> {
    this.#tasks.set(task.id, task);
    return task;
  }
  async remove(id: number): Promise<boolean> {
    return this.#tasks.delete(id);
  }
}
