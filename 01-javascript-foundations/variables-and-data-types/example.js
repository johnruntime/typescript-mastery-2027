import assert from "node:assert/strict";

let score = 10;
const copy = score;
score += 5;
assert.equal(copy, 10); // primitives are copied by value

const user = { name: "Amina" };
const sameUser = user;
sameUser.name = "Bilal";
assert.equal(user.name, "Bilal"); // both names point to one object

assert.equal(typeof null, "object");
assert.notEqual(0.1 + 0.2, 0.3);
assert.equal(hoisted(), "works");
assert.throws(() => {
  early;
  const early = 1;
}, ReferenceError);

function hoisted() {
  return "works";
}

console.log("variables: ok");
