import assert from "node:assert/strict";

type Request =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function render(request: Request): string {
  switch (request.status) {
    case "loading":
      return "...";
    case "success":
      return request.data.join();
    case "error":
      return request.message;
    default:
      return request satisfies never;
  }
}

assert.equal(render({ status: "success", data: ["a", "b"] }), "a,b");
assert.equal(render({ status: "error", message: "offline" }), "offline");
console.log("discriminated-unions: ok");
