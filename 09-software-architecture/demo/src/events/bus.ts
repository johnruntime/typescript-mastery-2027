// An in-process stand-in for a broker, showing retries, duplicates and dead letters.
export type Event = { id: string; type: string; data: unknown };
type Handler = (event: Event) => Promise<void>;

export function createBus(maxAttempts = 3) {
  const handlers = new Map<string, Handler[]>();
  const deadLetters: Event[] = [];

  return {
    deadLetters,
    subscribe(type: string, handler: Handler): void {
      handlers.set(type, [...(handlers.get(type) ?? []), handler]);
    },
    async publish(event: Event): Promise<void> {
      for (const handler of handlers.get(event.type) ?? []) {
        for (let attempt = 1; ; attempt++) {
          try {
            await handler(event);
            break;
          } catch {
            if (attempt === maxAttempts) {
              deadLetters.push(event);
              break;
            }
          }
        }
      }
    },
  };
}

// Delivery can repeat, so consumers remember what they have completed.
export function idempotent(handler: Handler): Handler {
  const done = new Set<string>();
  return async (event) => {
    if (done.has(event.id)) return;
    await handler(event);
    done.add(event.id);
  };
}
