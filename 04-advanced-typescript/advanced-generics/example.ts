import assert from "node:assert/strict";

const tuple = <const T extends readonly string[]>(values: T): T => values;
const roles = tuple(["admin", "viewer"]);
const role: (typeof roles)[number] = "admin";

function pick<T extends string>(options: T[], fallback: NoInfer<T>): T {
  return options[0] ?? fallback;
}

class Builder<T extends object> {
  private readonly data: T;
  constructor(data: T) {
    this.data = data;
  }
  set<K extends string, V>(key: K, value: V): Builder<T & Record<K, V>> {
    return new Builder({ ...this.data, ...({ [key]: value } as Record<K, V>) });
  }
  build(): T {
    return this.data;
  }
}
// The one assertion above is needed: TypeScript widens a computed key to `string`.

const config = new Builder({}).set("host", "localhost").set("port", 80).build();
assert.equal(config.port.toFixed(0), "80");
assert.equal(role, roles[0]);
export function mistake(): void {
  // @ts-expect-error: fallback must be one of the options
  pick(["a", "b"], "c");
}
console.log("advanced-generics: ok");
