// In-memory data keeps the demo small. It resets on restart; use a database in real apps.
import { z } from "zod";

export const newTaskSchema = z.object({ title: z.string().trim().min(1).max(100) });
export type Task = { id: number; title: string };

const tasks: Task[] = [{ id: 1, title: "Read the lesson" }];

export const listTasks = (): readonly Task[] => tasks;
export const findTask = (id: number) => tasks.find((task) => task.id === id);
export function addTask(title: string): Task {
  const task = { id: tasks.length + 1, title };
  tasks.push(task);
  return task;
}
