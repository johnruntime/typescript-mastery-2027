import assert from "node:assert/strict";

type User = { readonly id: number; name: string; nickname?: string };

const display = (user: { name: string; nickname?: string }) => user.nickname ?? user.name;

const user: User = { id: 1, name: "Zara" };
assert.equal(display(user), "Zara"); // extra id is fine for a variable

export function mistakes(): void {
  // @ts-expect-error: id is readonly
  user.id = 2;
  // @ts-expect-error: excess property in a literal (typo)
  display({ name: "Zara", nickName: "Z" });
}
console.log("objects: ok");
