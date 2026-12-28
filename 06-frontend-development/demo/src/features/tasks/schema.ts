import { z } from "zod";

export const newTaskSchema = z.object({
  title: z.string().trim().min(1, "Enter a title").max(100, "Title is too long"),
});

export const taskSchema = newTaskSchema.extend({ id: z.number().int(), done: z.boolean() });

export type NewTask = z.infer<typeof newTaskSchema>;
export type Task = z.infer<typeof taskSchema>;
