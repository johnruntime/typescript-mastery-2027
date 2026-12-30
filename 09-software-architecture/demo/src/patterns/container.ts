// A tiny typed container. Plain constructor arguments are usually enough.
type Factories<S> = { [K in keyof S]: (get: <D extends keyof S>(name: D) => S[D]) => S[K] };

export function createContainer<S extends object>(factories: Factories<S>) {
  const instances = new Map<keyof S, unknown>();
  const building = new Set<keyof S>();

  function get<K extends keyof S>(name: K): S[K] {
    if (!instances.has(name)) {
      if (building.has(name)) throw new Error(`Circular dependency at ${String(name)}`);
      building.add(name);
      try {
        instances.set(name, factories[name](get));
      } finally {
        building.delete(name);
      }
    }
    return instances.get(name) as S[K]; // only the matching factory writes this key
  }
  return { get };
}
