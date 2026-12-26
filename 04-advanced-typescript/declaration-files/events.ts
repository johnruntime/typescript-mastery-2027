// Extended by other files through module augmentation.
export interface AppEvents {
  "app:ready": { at: number };
}

type Handlers = { [K in keyof AppEvents]?: ((event: AppEvents[K]) => void)[] };
const handlers: Handlers = {};

export function on<K extends keyof AppEvents>(name: K, fn: (event: AppEvents[K]) => void): void {
  const list: ((event: AppEvents[K]) => void)[] = handlers[name] ?? [];
  Object.assign(handlers, { [name]: [...list, fn] });
}

export function emit<K extends keyof AppEvents>(name: K, event: AppEvents[K]): void {
  for (const fn of handlers[name] ?? []) fn(event);
}
