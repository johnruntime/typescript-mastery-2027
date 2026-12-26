import assert from "node:assert/strict";

type Animal = { name: string };
type Dog = Animal & { bark: () => string };
type Producer<out T> = () => T;
type Consumer<in T> = (value: T) => void;

const makeDog: Producer<Dog> = () => ({ name: "Rex", bark: () => "woof" });
const makeAnimal: Producer<Animal> = makeDog;
const seeAnimal: Consumer<Animal> = (animal) => assert.ok(animal.name);
const seeDog: Consumer<Dog> = seeAnimal;
seeDog(makeDog());

export function mistake(consumer: Consumer<Dog>): void {
  // @ts-expect-error: a Dog consumer cannot accept every Animal
  const wrong: Consumer<Animal> = consumer;
  void wrong;
}
assert.equal(makeAnimal().name, "Rex");
console.log("variance: ok");
