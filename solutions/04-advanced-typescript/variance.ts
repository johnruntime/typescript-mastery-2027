import assert from "node:assert/strict";

type Animal = { name: string };
type Dog = Animal & { tricks: number };

const names = (animals: readonly Animal[]) => animals.map((a) => a.name);
const dogs: Dog[] = [{ name: "Rex", tricks: 2 }];

assert.deepEqual(names(dogs), ["Rex"]);
