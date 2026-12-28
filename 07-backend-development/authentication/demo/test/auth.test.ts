import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { test } from "node:test";
import { createApp, type Note } from "../src/app.ts";
import { can } from "../src/authorization.ts";
import { hashPassword, verifyPassword } from "../src/password.ts";
import { createRateLimiter } from "../src/rate-limit.ts";
import { AuthService } from "../src/service.ts";
import { createAccessTokens } from "../src/tokens.ts";

const tokens = createAccessTokens(randomBytes(32));

test("passwords are salted and verifiable", async () => {
  const hash = await hashPassword("correct horse battery");
  assert.ok(hash.startsWith("$argon2id$"));
  assert.notEqual(hash, await hashPassword("correct horse battery"));
  assert.equal(await verifyPassword(hash, "correct horse battery"), true);
  assert.equal(await verifyPassword(hash, "wrong"), false);
});

test("access tokens reject expiry, tampering and other keys", async () => {
  const identity = { userId: "u1", role: "member" } as const;
  const token = await tokens.sign(identity);
  assert.deepEqual(await tokens.verify(token), identity);
  await assert.rejects(tokens.verify(`${token}x`));
  await assert.rejects(tokens.verify(await createAccessTokens(randomBytes(32)).sign(identity)));
  await assert.rejects(tokens.verify(await tokens.sign(identity, "-1s")));
});

test("reusing a refresh token ends the whole session", async () => {
  const auth = new AuthService(tokens);
  await auth.register("a@example.com", "a long password");
  const first = await auth.login("a@example.com", "a long password");
  const second = await auth.refresh(first.refreshToken);

  await assert.rejects(auth.refresh(first.refreshToken));
  await assert.rejects(auth.refresh(second.refreshToken));
  await assert.rejects(auth.login("a@example.com", "bad password!!"));
  await assert.rejects(auth.login("nobody@example.com", "a long password"));
});

test("ownership and roles", () => {
  assert.equal(can({ userId: "a", role: "member" }, "note:read", { ownerId: "b" }), false);
  assert.equal(can({ userId: "a", role: "member" }, "note:read", { ownerId: "a" }), true);
  assert.equal(can({ userId: "a", role: "admin" }, "note:delete", { ownerId: "b" }), true);
});

test("rate limiter resets after the window", () => {
  let time = 0;
  const allow = createRateLimiter(2, 100, () => time);
  assert.deepEqual([allow("k"), allow("k"), allow("k")], [true, true, false]);
  time = 100;
  assert.equal(allow("k"), true);
});

test("HTTP flow", async (t) => {
  const notes = new Map<string, Note>([["n1", { id: "n1", ownerId: "other", text: "private" }]]);
  const server = createApp(new AuthService(tokens), tokens, notes).listen(0);
  t.after(() => server.close());
  await once(server, "listening");
  const address = server.address();
  assert.ok(typeof address === "object" && address !== null);
  const url = `http://127.0.0.1:${address.port}`;
  const post = (path: string, body: object) =>
    fetch(url + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  const account = { email: "me@example.com", password: "a long password" };

  assert.equal((await post("/register", account)).status, 201);
  assert.equal((await post("/register", account)).status, 409);
  assert.equal((await post("/register", { ...account, role: "admin" })).status, 400);
  const session = (await (await post("/login", account)).json()) as { accessToken: string };

  assert.equal((await fetch(`${url}/notes/n1`)).status, 401);
  const other = await fetch(`${url}/notes/n1`, {
    headers: { authorization: `Bearer ${session.accessToken}` },
  });
  assert.equal(other.status, 404);
});
