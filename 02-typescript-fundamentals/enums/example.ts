import assert from "node:assert/strict";

const Status = { Open: "open", Done: "done" } as const;
type Status = (typeof Status)[keyof typeof Status];

const isClosed = (status: Status): boolean => status === Status.Done;

assert.equal(isClosed("done"), true);
assert.equal(isClosed(Status.Open), false);
export function mistake(): void {
  // @ts-expect-error: not one of the allowed values
  isClosed("closed");
}
console.log("enums: ok");
