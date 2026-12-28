import { useQuery } from "@tanstack/react-query";
import { useDeferredValue, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router";
import { List } from "../../shared/List";
import { Button } from "../../shared/Button";
import { fetchTasks } from "./api";
import type { Task } from "./schema";
import { useFilterStore, type Filter } from "./store";
import { TaskForm } from "./TaskForm";

const filters: readonly Filter[] = ["all", "open", "done"];

export function visibleTasks(tasks: readonly Task[], filter: Filter, search: string): Task[] {
  const needle = search.toLowerCase();
  return tasks.filter(
    (task) =>
      (filter === "all" || task.done === (filter === "done")) &&
      task.title.toLowerCase().includes(needle),
  );
}

export function TasksPage({ load = fetchTasks }: { load?: () => Promise<Task[]> }) {
  const remote = useQuery({ queryKey: ["tasks"], queryFn: () => load(), retry: false });
  const [local, setLocal] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const searchRef = useRef<HTMLInputElement>(null);
  const { filter, setFilter } = useFilterStore();

  const tasks = visibleTasks([...(remote.data ?? []), ...local], filter, deferredSearch);

  const onSearch = (event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value);
  const clear = () => {
    setSearch("");
    searchRef.current?.focus();
  };

  return (
    <>
      <h1>Tasks</h1>
      <TaskForm
        onAdd={({ title }) =>
          setLocal((items) => [...items, { id: -(items.length + 1), title, done: false }])
        }
      />
      <label htmlFor="search">Search</label>
      <input id="search" ref={searchRef} value={search} onChange={onSearch} />
      <Button onClick={clear}>Clear</Button>
      {filters.map((value) => (
        <Button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
          {value}
        </Button>
      ))}
      {remote.isPending && <p aria-live="polite">Loading tasks...</p>}
      {remote.isError && <p role="alert">Could not load saved tasks.</p>}
      <List items={tasks} getKey={(task) => task.id} empty={<p>No tasks.</p>}>
        {(task) => <Link to={`/tasks/${task.id}`}>{task.title}</Link>}
      </List>
    </>
  );
}
