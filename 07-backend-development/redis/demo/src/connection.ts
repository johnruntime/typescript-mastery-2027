export function redisOptions(url = process.env.REDIS_URL ?? "redis://localhost:6379") {
  const { hostname, port, password } = new URL(url);
  return { host: hostname, port: Number(port || 6379), ...(password ? { password } : {}) };
}
