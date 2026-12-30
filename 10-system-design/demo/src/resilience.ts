type Clock = () => number;

// Token bucket: allows bursts up to the capacity, then a steady rate.
export function tokenBucket(capacity: number, refillPerSecond: number, now: Clock = Date.now) {
  let tokens = capacity;
  let last = now();
  return (): boolean => {
    const time = now();
    tokens = Math.min(capacity, tokens + ((time - last) / 1000) * refillPerSecond);
    last = time;
    if (tokens < 1) return false;
    tokens -= 1;
    return true;
  };
}

// Circuit breaker: stop calling a failing dependency, then test it with one request.
export function circuitBreaker(threshold: number, coolDownMs: number, now: Clock = Date.now) {
  let failures = 0;
  let openedAt: number | undefined;
  let probing = false;

  return async <T>(call: () => Promise<T>): Promise<T> => {
    if (openedAt !== undefined) {
      if (probing || now() - openedAt < coolDownMs) throw new Error("Circuit open");
      probing = true;
    }
    try {
      const result = await call();
      failures = 0;
      openedAt = undefined;
      return result;
    } catch (error) {
      failures += 1;
      if (failures >= threshold) openedAt = now();
      throw error;
    } finally {
      probing = false;
    }
  };
}

// Exponential backoff with full jitter, so clients do not retry in step.
export async function retry<T>(
  call: () => Promise<T>,
  {
    attempts = 3,
    baseMs = 100,
    random = Math.random,
    sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)),
  } = {},
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await call();
    } catch (error) {
      if (attempt >= attempts) throw error;
      await sleep(random() * baseMs * 2 ** (attempt - 1));
    }
  }
}

// Idempotency: the same key returns the first result instead of acting twice.
export function idempotency<T>() {
  const results = new Map<string, { fingerprint: string; result: Promise<T> }>();

  return (key: string, fingerprint: string, action: () => Promise<T>): Promise<T> => {
    const existing = results.get(key);
    if (existing) {
      if (existing.fingerprint !== fingerprint) {
        return Promise.reject(new Error("Key reused with a different request"));
      }
      return existing.result;
    }
    const result = action().catch((error: unknown) => {
      results.delete(key); // allow a retry after a failure
      throw error;
    });
    results.set(key, { fingerprint, result });
    return result;
  };
}
