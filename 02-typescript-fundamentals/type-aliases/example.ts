import assert from "node:assert/strict";

type Id = string | number;
type Timestamped = { createdAt: Date };
type Post = { id: Id; title: string } & Timestamped;

const post: Post = { id: "p1", title: "Hello", createdAt: new Date(0) };
assert.equal(post.createdAt.getTime(), 0);

export function mistake(): void {
  // @ts-expect-error: createdAt is required by the intersection
  const incomplete: Post = { id: 2, title: "x" };
  void incomplete;
}
console.log("type aliases: ok");
