import { Injectable, NotFoundException } from "@nestjs/common";

export type Task = { id: number; title: string };

@Injectable()
export class TasksService {
  private readonly tasks: Task[] = [];

  create(title: string): Task {
    const task = { id: this.tasks.length + 1, title };
    this.tasks.push(task);
    return task;
  }

  get(id: number): Task {
    const task = this.tasks.find((item) => item.id === id);
    if (!task) throw new NotFoundException("Task not found");
    return task;
  }
}
