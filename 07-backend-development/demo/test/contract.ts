// The same behaviour is expected from both frameworks.
import assert from "node:assert/strict";

export type Call = (
  method: string,
  path: string,
  body?: string,
) => Promise<{ status: number; body: unknown }>;

export async function checkTaskApi(call: Call): Promise<void> {
  const json = JSON.stringify;

  assert.deepEqual((await call("GET", "/health")).body, { status: "ok" });

  const created = await call("POST", "/tasks", json({ title: "  Learn  " }));
  assert.equal(created.status, 201);
  assert.deepEqual(created.body, { id: 1, title: "Learn", done: false });

  assert.equal((await call("POST", "/tasks", json({ title: "" }))).status, 400);
  assert.equal((await call("POST", "/tasks", json({ title: "a", admin: true }))).status, 400);
  assert.equal((await call("POST", "/tasks", "{not json")).status, 400);
  assert.equal((await call("POST", "/tasks", json({ title: "x".repeat(20_000) }))).status, 413);

  const updated = await call("PATCH", "/tasks/1", json({ done: true }));
  assert.deepEqual(updated.body, { id: 1, title: "Learn", done: true });

  assert.equal((await call("GET", "/tasks?limit=1000")).status, 400);
  assert.equal((await call("GET", "/tasks/abc")).status, 400);
  assert.equal((await call("GET", "/tasks/99")).status, 404);
  assert.equal((await call("GET", "/nope")).status, 404);
  assert.equal((await call("DELETE", "/tasks/1")).status, 204);
  assert.equal((await call("DELETE", "/tasks/1")).status, 404);
}
