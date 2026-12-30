export type Message = { seq: number; clientId: string; sender: string; text: string };

// One conversation: the server assigns the order, and resends do not duplicate.
export function createConversation(members: ReadonlySet<string>) {
  const log: Message[] = [];
  const seen = new Map<string, Message>();

  const assertMember = (user: string) => {
    if (!members.has(user)) throw new Error("Not a member");
  };

  return {
    send(sender: string, clientId: string, text: string): Message {
      assertMember(sender);
      const key = `${sender}\u0000${clientId}`;
      const existing = seen.get(key);
      if (existing) return existing;
      const message = { seq: log.length + 1, clientId, sender, text };
      log.push(message);
      seen.set(key, message);
      return message;
    },
    // A reconnecting client asks for everything after the last number it has.
    since(user: string, seq: number, limit = 100): Message[] {
      assertMember(user);
      return log.filter((message) => message.seq > seq).slice(0, limit);
    },
  };
}
