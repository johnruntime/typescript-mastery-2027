import assert from "node:assert/strict";

function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

class Queue<T> {
  #items: T[] = [];
  add(item: T): void {
    this.#items.push(item);
  }
  next(): T | undefined {
    return this.#items.shift();
  }
}

assert.equal(first([1, 2])?.toFixed(1), "1.0");
assert.equal(longest("ab", "abc"), "abc");
const queue = new Queue<string>();
queue.add("job");
assert.equal(queue.next(), "job");
export function mistake(): void {
  // @ts-expect-error: numbers have no length
  longest(1, 2);
}
console.log("generics: ok");
