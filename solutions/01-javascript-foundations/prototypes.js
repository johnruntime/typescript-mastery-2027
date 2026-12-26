import assert from "node:assert/strict";

class Shape {
  area() {
    throw new Error("not implemented");
  }
}
class Circle extends Shape {
  constructor(r) {
    super();
    this.r = r;
  }
  area() {
    return Math.PI * this.r ** 2;
  }
}
class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }
  area() {
    return this.side ** 2;
  }
}
class Stack {
  #items = [];
  push(item) {
    this.#items.push(item);
  }
  pop() {
    return this.#items.pop();
  }
  get size() {
    return this.#items.length;
  }
}

assert.equal(new Square(3).area(), 9);
assert.ok(new Circle(1).area() > 3.14);
const stack = new Stack();
stack.push(1);
assert.equal(stack.size, 1);
assert.equal(stack.pop(), 1);
