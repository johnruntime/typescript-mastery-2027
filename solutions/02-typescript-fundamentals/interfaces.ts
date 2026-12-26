import assert from "node:assert/strict";

interface Item {
  id: number;
  name: string;
}
interface Repository {
  add(item: Item): void;
  find(id: number): Item | undefined;
}

class MemoryRepository implements Repository {
  #items = new Map<number, Item>();
  add(item: Item): void {
    this.#items.set(item.id, item);
  }
  find(id: number): Item | undefined {
    return this.#items.get(id);
  }
}

const repo = new MemoryRepository();
repo.add({ id: 1, name: "a" });
assert.equal(repo.find(1)?.name, "a");
assert.equal(repo.find(2), undefined);
