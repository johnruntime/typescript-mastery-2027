import { generateKeyPairSync, randomUUID, sign, verify, type KeyObject } from "node:crypto";

type Key = { id: string; publicKey: KeyObject; privateKey: KeyObject };

// Rotate signing keys without logging everyone out: sign with the newest, verify with the rest.
// This shows rotation only. Use a maintained JWT library for real tokens.
export function createKeyRing() {
  const create = (): Key => ({ id: randomUUID(), ...generateKeyPairSync("ed25519") });
  let current = create();
  const keys = new Map([[current.id, current]]);

  return {
    rotate(): void {
      current = create();
      keys.set(current.id, current);
    },
    retire(keyId: string): void {
      if (keyId === current.id) throw new Error("Cannot retire the current key");
      keys.delete(keyId);
    },
    sign(payload: string) {
      const signature = sign(null, Buffer.from(payload), current.privateKey).toString("base64url");
      return { keyId: current.id, payload, signature };
    },
    verify(token: { keyId: string; payload: string; signature: string }): boolean {
      const key = keys.get(token.keyId);
      return (
        key !== undefined &&
        verify(
          null,
          Buffer.from(token.payload),
          key.publicKey,
          Buffer.from(token.signature, "base64url"),
        )
      );
    },
  };
}
