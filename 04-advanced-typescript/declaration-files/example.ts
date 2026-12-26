import assert from "node:assert/strict";

import { slugify } from "./legacy.js";
import { emit, on } from "./events.ts";

declare module "./events.ts" {
  interface AppEvents {
    "user:created": { id: string };
  }
}

assert.equal(slugify("Hello World"), "hello-world");

const seen: string[] = [];
on("user:created", (event) => seen.push(event.id));
emit("user:created", { id: "u_1" });
assert.deepEqual(seen, ["u_1"]);
console.log("declaration-files: ok");
