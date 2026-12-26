import assert from "node:assert/strict";

type Method = "GET" | "POST";
const send = (method: Method) => `${method} /users`;

const loose = { method: "GET" };
const exact = { method: "GET" } as const;

assert.equal(send(exact.method), "GET /users");
export function mistake(): void {
  // @ts-expect-error: loose.method widened to string
  send(loose.method);
}
console.log("literals: ok");
