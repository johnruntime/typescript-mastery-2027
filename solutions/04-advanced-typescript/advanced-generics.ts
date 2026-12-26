import assert from "node:assert/strict";

const defineRoutes = <const T extends Record<string, `/${string}`>>(routes: T): T => routes;

const routes = defineRoutes({ home: "/", users: "/users" });
const users: "/users" = routes.users;
assert.equal(users, "/users");
