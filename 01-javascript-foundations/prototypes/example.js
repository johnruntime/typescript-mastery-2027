import assert from "node:assert/strict";

class Animal {
  #name;
  constructor(name) {
    this.#name = name;
  }
  speak() {
    return `${this.#name} makes a sound`;
  }
}

class Dog extends Animal {
  speak() {
    return `${super.speak()}: woof`;
  }
}

const dog = new Dog("Rex");
assert.equal(dog.speak(), "Rex makes a sound: woof");
assert.equal(Object.getPrototypeOf(dog), Dog.prototype);
assert.equal(Object.hasOwn(dog, "speak"), false);
assert.equal(dog instanceof Animal, true);

console.log("prototypes: ok");
