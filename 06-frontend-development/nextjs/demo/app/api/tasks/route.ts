import { addTask, listTasks, newTaskSchema } from "../../../lib/tasks";

export function GET() {
  return Response.json(listTasks());
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = newTaskSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Invalid task" }, { status: 400 });

  return Response.json(addTask(parsed.data.title), { status: 201 });
}
