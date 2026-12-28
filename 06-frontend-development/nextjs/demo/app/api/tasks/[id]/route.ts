import { findTask } from "../../../../lib/tasks";

export async function GET(_request: Request, context: RouteContext<"/api/tasks/[id]">) {
  const { id } = await context.params;
  const task = findTask(Number(id));
  return task ? Response.json(task) : Response.json({ error: "Not found" }, { status: 404 });
}
