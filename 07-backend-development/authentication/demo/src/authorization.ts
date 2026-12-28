import type { Identity, Role } from "./tokens.ts";

export type Permission = "note:read" | "note:delete";

// "own" means only resources the user owns; "any" means all of them.
const rules: Record<Role, Record<Permission, "own" | "any">> = {
  member: { "note:read": "own", "note:delete": "own" },
  admin: { "note:read": "any", "note:delete": "any" },
};

export function can(who: Identity, permission: Permission, resource: { ownerId: string }): boolean {
  return rules[who.role][permission] === "any" || resource.ownerId === who.userId;
}
