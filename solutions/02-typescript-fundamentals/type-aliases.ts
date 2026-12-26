import assert from "node:assert/strict";

type User = { name: string };
type AuditedUser = User & { updatedBy: string };

const user: AuditedUser = { name: "Noor", updatedBy: "admin" };
assert.equal(user.updatedBy, "admin");
