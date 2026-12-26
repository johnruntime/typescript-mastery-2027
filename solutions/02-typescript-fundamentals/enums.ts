import assert from "node:assert/strict";

const Role = { Admin: "admin", Viewer: "viewer" } as const;
type Role = (typeof Role)[keyof typeof Role];

const canEdit = (role: Role): boolean => role === Role.Admin;

assert.equal(canEdit("admin"), true);
assert.equal(canEdit(Role.Viewer), false);
