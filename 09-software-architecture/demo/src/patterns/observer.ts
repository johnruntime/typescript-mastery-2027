// Observer: publishers do not know who is listening.
export class Subject<T> {
  #listeners = new Set<(value: T) => void>();

  subscribe(listener: (value: T) => void): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener); // always offer a way to stop
  }

  publish(value: T): void {
    for (const listener of this.#listeners) listener(value);
  }
}
