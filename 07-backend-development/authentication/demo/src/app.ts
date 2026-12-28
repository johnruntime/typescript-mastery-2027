import express, { type ErrorRequestHandler, type Request } from "express";
import { z } from "zod";
import { can } from "./authorization.ts";
import { createRateLimiter } from "./rate-limit.ts";
import { AuthError, type AuthService } from "./service.ts";
import type { AccessTokens, Identity } from "./tokens.ts";

const credentials = z.strictObject({
  email: z.email().toLowerCase(),
  password: z.string().min(12).max(128),
});
const refreshBody = z.strictObject({ refreshToken: z.string().max(200) });

export type Note = { id: string; ownerId: string; text: string };

export function createApp(auth: AuthService, tokens: AccessTokens, notes: Map<string, Note>) {
  const app = express();
  const allow = createRateLimiter(10, 60_000);
  app.use(express.json({ limit: "10kb" }));

  async function authenticate(req: Request): Promise<Identity> {
    const [scheme, token] = (req.headers.authorization ?? "").split(" ");
    if (scheme !== "Bearer" || !token) throw new AuthError(401, "Sign in required");
    return tokens.verify(token).catch(() => {
      throw new AuthError(401, "Sign in required");
    });
  }

  app.post("/register", async (req, res) => {
    const { email, password } = credentials.parse(req.body);
    res.status(201).json(await auth.register(email, password));
  });
  app.post("/login", async (req, res) => {
    if (!allow(req.ip ?? "unknown")) throw new AuthError(429, "Too many attempts");
    const { email, password } = credentials.parse(req.body);
    res.json(await auth.login(email, password));
  });
  app.post("/refresh", async (req, res) => {
    res.json(await auth.refresh(refreshBody.parse(req.body).refreshToken));
  });
  app.post("/logout", (req, res) => {
    auth.logout(refreshBody.parse(req.body).refreshToken);
    res.status(204).end();
  });

  app.get("/notes/:id", async (req, res) => {
    const who = await authenticate(req);
    const note = notes.get(z.string().parse(req.params.id));
    // Same answer for "missing" and "not yours", so ids cannot be probed.
    if (!note || !can(who, "note:read", note)) throw new AuthError(404, "Note not found");
    res.json(note);
  });

  const onError: ErrorRequestHandler = (error, _req, res, _next) => {
    if (error instanceof AuthError) res.status(error.status).json({ error: error.message });
    else if (error instanceof z.ZodError) res.status(400).json({ error: "Invalid request" });
    else res.status(500).json({ error: "Internal server error" });
  };
  app.use(onError);
  return app;
}
