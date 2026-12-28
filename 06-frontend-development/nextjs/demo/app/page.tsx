import Link from "next/link";
import { connection } from "next/server";
import { listTasks } from "../lib/tasks";
import { AddForm } from "./add-form";

// A Server Component: it reads data directly and sends no JavaScript of its own.
export default async function Page() {
  await connection(); // render per request, because the data changes

  return (
    <main>
      <h1>Tasks</h1>
      <AddForm />
      <ul>
        {listTasks().map((task) => (
          <li key={task.id}>
            <Link href={`/tasks/${task.id}`}>{task.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
