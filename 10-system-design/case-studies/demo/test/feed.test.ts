import assert from "node:assert/strict";
import { test } from "node:test";
import { createFeed } from "../src/feed.ts";

test("hybrid fan-out, ordering and paging", () => {
  const feed = createFeed(2);
  feed.follow("me", "friend");
  feed.follow("me", "star");
  const early = feed.publish("star"); // pushed: only one follower so far
  feed.follow("you", "star");
  const post = feed.publish("friend");
  const late = feed.publish("star"); // pulled: now a large account
  assert.deepEqual(
    feed.read("me").map((p) => p.id),
    [late.id, post.id, early.id],
  );
  assert.deepEqual(
    feed.read("me", 1, late.id).map((p) => p.id),
    [post.id],
  );
});
