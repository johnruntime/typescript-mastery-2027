import assert from "node:assert/strict";

const routes = { home: "/", users: "/users" } as const;
type RouteName = keyof typeof routes;

const path = (name: RouteName) => routes[name];

assert.equal(path("users"), "/users");
export function mistake(): void {
  // @ts-expect-error: unknown route
  path("admin");
}
console.log("keyof-and-typeof: ok");
