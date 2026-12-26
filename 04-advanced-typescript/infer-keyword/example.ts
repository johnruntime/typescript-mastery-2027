import assert from "node:assert/strict";

type Params<P extends string> = P extends `${string}:${infer Name}/${infer Rest}`
  ? Name | Params<Rest>
  : P extends `${string}:${infer Name}`
    ? Name
    : never;

function buildPath<P extends string>(path: P, params: Record<Params<P>, string>): string {
  const values: Record<string, string> = params;
  return path.replace(/:(\w+)/g, (_, key: string) => encodeURIComponent(values[key] ?? ""));
}

assert.equal(buildPath("/users/:id/posts/:post", { id: "1", post: "a b" }), "/users/1/posts/a%20b");
export function mistake(): void {
  // @ts-expect-error: "id" is missing
  buildPath("/users/:id", {});
}
console.log("infer-keyword: ok");
