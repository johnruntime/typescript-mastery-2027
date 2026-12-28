import { createHash, randomBytes } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";
import { z } from "zod";

export const roleSchema = z.enum(["member", "admin"]);
export type Role = z.infer<typeof roleSchema>;
export type Identity = { userId: string; role: Role };

const claimsSchema = z.object({ sub: z.string(), role: roleSchema });
const issuer = "course-auth";
const audience = "course-api";

export function createAccessTokens(secret: Uint8Array) {
  if (secret.length < 32) throw new Error("The signing secret needs at least 32 bytes");

  return {
    sign: ({ userId, role }: Identity, lifetime = "15m"): Promise<string> =>
      new SignJWT({ role })
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(userId)
        .setIssuer(issuer)
        .setAudience(audience)
        .setIssuedAt()
        .setExpirationTime(lifetime)
        .sign(secret),

    async verify(token: string): Promise<Identity> {
      // Pin the algorithm, issuer and audience. Then validate the claims.
      const { payload } = await jwtVerify(token, secret, {
        algorithms: ["HS256"],
        issuer,
        audience,
      });
      const claims = claimsSchema.parse(payload);
      return { userId: claims.sub, role: claims.role };
    },
  };
}

export type AccessTokens = ReturnType<typeof createAccessTokens>;

// Refresh tokens are random strings. Only their hash is stored.
export const newRefreshToken = (): string => randomBytes(32).toString("base64url");
export const hashToken = (token: string): string =>
  createHash("sha256").update(token).digest("base64url");
