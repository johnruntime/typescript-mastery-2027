import assert from "node:assert/strict";

function greet(name: string): string {
  return `Hello, ${name}`;
}

assert.equal(greet("Ali"), "Hello, Ali");

export function mistake(): void {
  // @ts-expect-error: a number is not a string
  greet(42);
}
