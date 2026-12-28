import { z } from "zod";

export const createTaskSchema = z.strictObject({ title: z.string().trim().min(1).max(100) });
export const updateTaskSchema = z.strictObject({ done: z.boolean() });
export const idSchema = z.object({ id: z.coerce.number().int().positive() });
export const pageSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

export type Task = { id: number; title: string; done: boolean };
export type Page = z.infer<typeof pageSchema>;
