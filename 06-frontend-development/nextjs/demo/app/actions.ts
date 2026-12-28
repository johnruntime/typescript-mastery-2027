"use server";

import { revalidatePath } from "next/cache";
import { addTask, newTaskSchema } from "../lib/tasks";

export type FormState = { error: string | null };

// A Server Action is a public endpoint: validate input, and check authorization in real apps.
export async function createTask(_previous: FormState, data: FormData): Promise<FormState> {
  const parsed = newTaskSchema.safeParse({ title: data.get("title") });
  if (!parsed.success) return { error: "Enter a title of 1 to 100 characters" };

  addTask(parsed.data.title);
  revalidatePath("/");
  return { error: null };
}
