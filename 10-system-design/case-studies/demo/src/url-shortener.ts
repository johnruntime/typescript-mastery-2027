const alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function base62(value: bigint): string {
  if (value < 0n) throw new RangeError("value must not be negative");
  let out = "";
  do {
    out = alphabet.charAt(Number(value % 62n)) + out;
    value /= 62n;
  } while (value > 0n);
  return out;
}

export function createShortener(nextId: () => bigint) {
  const links = new Map<string, { url: string; expiresAt: number }>();

  return {
    shorten(input: string, expiresAt = Infinity): string {
      const url = new URL(input);
      if (url.protocol !== "https:" && url.protocol !== "http:") {
        throw new Error("Only http and https links are allowed");
      }
      const code = base62(nextId());
      links.set(code, { url: url.href, expiresAt });
      return code;
    },
    resolve(code: string, now = Date.now()): string | undefined {
      const link = links.get(code);
      return link && link.expiresAt > now ? link.url : undefined;
    },
  };
}
