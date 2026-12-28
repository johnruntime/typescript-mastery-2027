import { notFound } from "next/navigation";
import { findTask } from "../../../lib/tasks";

export default async function TaskPage(props: PageProps<"/tasks/[id]">) {
  const { id } = await props.params;
  const task = findTask(Number(id));
  if (!task) notFound();

  return <h1>{task.title}</h1>;
}
