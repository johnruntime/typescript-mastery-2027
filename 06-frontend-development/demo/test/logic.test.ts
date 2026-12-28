import { describe, expect, it } from "vitest";
import { ApiError, fetchTasks } from "../src/features/tasks/api";
import { added, makeStore, toggled } from "../src/features/tasks/slice";
import { visibleTasks } from "../src/features/tasks/TasksPage";

const respond = (body: unknown, status = 200): typeof fetch => {
  return async () => new Response(JSON.stringify(body), { status });
};

describe("tasks logic", () => {
  it("accepts valid data", async () => {
    const tasks = await fetchTasks("/x", respond([{ id: 1, title: "a", done: false }]));
    expect(tasks).toHaveLength(1);
  });

  it("rejects invalid data and failed requests", async () => {
    await expect(fetchTasks("/x", respond([{ id: "1" }]))).rejects.toThrow();
    await expect(fetchTasks("/x", respond([], 500))).rejects.toBeInstanceOf(ApiError);
  });

  it("filters", () => {
    const tasks = [
      { id: 1, title: "Read", done: true },
      { id: 2, title: "Write", done: false },
    ];
    expect(visibleTasks(tasks, "open", "")).toEqual([tasks[1]]);
    expect(visibleTasks(tasks, "all", "REA")).toEqual([tasks[0]]);
  });

  it("updates the Redux store", () => {
    const store = makeStore();
    store.dispatch(added("Learn"));
    store.dispatch(toggled(1));
    expect(store.getState().tasks.items[0]?.done).toBe(true);
  });
});
