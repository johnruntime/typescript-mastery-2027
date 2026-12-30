import { createHash } from "node:crypto";

export function roundRobin<T>(servers: readonly T[]): () => T {
  let next = 0;
  return () => {
    const server = servers[next % servers.length];
    if (server === undefined) throw new Error("No servers");
    next += 1;
    return server;
  };
}

const position = (key: string) => createHash("sha256").update(key).digest().readUInt32BE(0);

// Consistent hashing: adding a node moves only some keys, not nearly all of them.
export function hashRing(nodes: readonly string[], replicas = 100): (key: string) => string {
  const ring = nodes
    .flatMap((node) =>
      Array.from({ length: replicas }, (_, i) => ({ at: position(`${node}#${i}`), node })),
    )
    .sort((a, b) => a.at - b.at);

  return (key) => {
    const at = position(key);
    const owner = ring.find((point) => point.at >= at) ?? ring[0];
    if (!owner) throw new Error("No nodes");
    return owner.node;
  };
}
