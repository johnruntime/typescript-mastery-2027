import assert from "node:assert/strict";

type User = { id: number; name: string; email: string };
type NewUser = Omit<User, "id">;
type UserPatch = Partial<NewUser>;

const update = (user: User, patch: UserPatch): User => ({ ...user, ...patch });

const user: User = { id: 1, name: "A", email: "a@example.com" };
assert.equal(update(user, { name: "B" }).name, "B");

const load = async () => user;
type Loaded = Awaited<ReturnType<typeof load>>;
const same: Loaded = await load();
assert.equal(same.id, 1);

const labels: Record<"on" | "off", string> = { on: "Enabled", off: "Disabled" };
assert.equal(labels.off, "Disabled");
console.log("utility-types: ok");
