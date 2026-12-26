import assert from "node:assert/strict";

type Errors<T> = { [K in keyof T]?: string };
type Signup = { email: string; age: number };

function validate(input: Signup): Errors<Signup> {
  const errors: Errors<Signup> = {};
  if (!input.email.includes("@")) errors.email = "invalid email";
  if (input.age < 0) errors.age = "invalid age";
  return errors;
}

assert.deepEqual(validate({ email: "x", age: 1 }), { email: "invalid email" });
console.log("mapped-types: ok");
