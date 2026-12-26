import assert from "node:assert/strict";

const greet = (name = "friend") => `Hello, ${name}`;
assert.equal(greet(), "Hello, friend");
assert.equal(greet(null), "Hello, null");

const compose = (f, g) => (x) => f(g(x));
const double = (n) => n * 2;
const increment = (n) => n + 1;
assert.equal(compose(double, increment)(3), 8);

console.log("functions: ok");
