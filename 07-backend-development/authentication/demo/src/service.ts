import { randomUUID } from "node:crypto";
import { hashPassword, verifyPassword } from "./password.ts";
import { hashToken, newRefreshToken, type AccessTokens, type Role } from "./tokens.ts";

export class AuthError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type User = { id: string; email: string; passwordHash: string; role: Role };
type Session = { userId: string; family: string; expiresAt: number; used: boolean };

const sessionMs = 7 * 24 * 60 * 60 * 1000;

// Memory storage keeps the lesson focused. Use a database in a real service.
export class AuthService {
  #users = new Map<string, User>();
  #sessions = new Map<string, Session>();
  #tokens: AccessTokens;
  #dummyHash = hashPassword("not a real password");

  constructor(tokens: AccessTokens) {
    this.#tokens = tokens;
  }

  async register(email: string, password: string): Promise<{ id: string }> {
    const passwordHash = await hashPassword(password);
    // Check and insert with no await between them, so two requests cannot both succeed.
    if (this.#users.has(email)) throw new AuthError(409, "Account already exists");
    const user: User = { id: randomUUID(), email, passwordHash, role: "member" };
    this.#users.set(email, user);
    return { id: user.id };
  }

  async login(email: string, password: string) {
    const user = this.#users.get(email);
    // Verify even for unknown emails, so timing reveals less about who has an account.
    const valid = await verifyPassword(user?.passwordHash ?? (await this.#dummyHash), password);
    if (!user || !valid) throw new AuthError(401, "Wrong email or password");
    return this.#issue(user, randomUUID());
  }

  async refresh(refreshToken: string) {
    const session = this.#sessions.get(hashToken(refreshToken));
    if (!session || session.expiresAt < Date.now()) throw new AuthError(401, "Invalid session");
    if (session.used) {
      // A used token came back: assume theft and end every session in the family.
      this.#revoke(session.family);
      throw new AuthError(401, "Invalid session");
    }
    session.used = true;
    const user = [...this.#users.values()].find((u) => u.id === session.userId);
    if (!user) throw new AuthError(401, "Invalid session");
    return this.#issue(user, session.family);
  }

  logout(refreshToken: string): void {
    const session = this.#sessions.get(hashToken(refreshToken));
    if (session) this.#revoke(session.family);
  }

  async #issue(user: User, family: string) {
    const refreshToken = newRefreshToken();
    this.#sessions.set(hashToken(refreshToken), {
      userId: user.id,
      family,
      expiresAt: Date.now() + sessionMs,
      used: false,
    });
    const accessToken = await this.#tokens.sign({ userId: user.id, role: user.role });
    return { accessToken, refreshToken };
  }

  #revoke(family: string): void {
    for (const [key, session] of this.#sessions) {
      if (session.family === family) this.#sessions.delete(key);
    }
  }
}
