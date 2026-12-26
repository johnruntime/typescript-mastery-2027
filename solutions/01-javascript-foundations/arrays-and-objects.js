import assert from "node:assert/strict";

const rename = (user, name) => ({ ...user, name });

function groupByStatus(tasks) {
  const groups = Object.create(null);
  for (const task of tasks) (groups[task.status] ??= []).push(task);
  return groups;
}

const user = { id: 1, name: "A" };
assert.equal(rename(user, "B").name, "B");
assert.equal(user.name, "A");
const groups = groupByStatus([{ status: "done" }, { status: "open" }, { status: "done" }]);
assert.equal(groups.done.length, 2);
