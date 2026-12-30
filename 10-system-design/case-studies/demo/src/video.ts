import { createHmac, timingSafeEqual } from "node:crypto";

export type Rendition = { name: string; width: number; height: number; bandwidth: number };

export function masterPlaylist(renditions: readonly Rendition[]): string {
  const lines = renditions.flatMap((r) => [
    `#EXT-X-STREAM-INF:BANDWIDTH=${r.bandwidth},RESOLUTION=${r.width}x${r.height}`,
    `${r.name}/index.m3u8`,
  ]);
  return ["#EXTM3U", ...lines, ""].join("\n");
}

// A video is ready only when every chunk of every rendition has been encoded.
export function createTranscode(chunks: number, renditions: readonly string[]) {
  const done = new Set<string>();
  return {
    complete(rendition: string, chunk: number): boolean {
      if (!renditions.includes(rendition) || chunk < 0 || chunk >= chunks) {
        throw new RangeError("Unknown chunk");
      }
      done.add(`${rendition}:${chunk}`); // a repeated report changes nothing
      return done.size === chunks * renditions.length;
    },
  };
}

// Short-lived signed paths let a CDN serve private files.
const signature = (path: string, expires: number, secret: string) =>
  createHmac("sha256", secret).update(`${path}\n${expires}`).digest("base64url");

export const signPath = (path: string, expires: number, secret: string) =>
  `${path}?expires=${expires}&sig=${signature(path, expires, secret)}`;

export function verifyPath(signed: string, secret: string, now: number): boolean {
  const url = new URL(signed, "http://local");
  const expires = Number(url.searchParams.get("expires"));
  const given = Buffer.from(url.searchParams.get("sig") ?? "");
  const wanted = Buffer.from(signature(url.pathname, expires, secret));
  return expires > now && given.length === wanted.length && timingSafeEqual(given, wanted);
}
