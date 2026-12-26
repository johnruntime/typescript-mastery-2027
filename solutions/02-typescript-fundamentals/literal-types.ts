import assert from "node:assert/strict";

type Light = "red" | "amber" | "green";

function next(light: Light): Light {
  switch (light) {
    case "red":
      return "green";
    case "green":
      return "amber";
    case "amber":
      return "red";
    default: {
      const unreachable: never = light;
      return unreachable;
    }
  }
}

assert.equal(next("red"), "green");
assert.equal(next(next(next("red"))), "red");
