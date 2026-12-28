// Fixed window, one process only. Part 3 of this module moves shared limits to Redis.
export function createRateLimiter(limit: number, windowMs: number, now = Date.now) {
  const hits = new Map<string, { count: number; resetsAt: number }>();

  return (key: string): boolean => {
    const time = now();
    let entry = hits.get(key);
    if (!entry || entry.resetsAt <= time) {
      entry = { count: 0, resetsAt: time + windowMs };
      hits.set(key, entry);
    }
    entry.count += 1;
    return entry.count <= limit;
  };
}
