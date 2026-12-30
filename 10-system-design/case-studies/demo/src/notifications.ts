export type Channel = "email" | "push" | "sms";
export type Preferences = { channels: Channel[]; quietHours?: { from: number; to: number } };
export type Request = { id: string; userId: string; urgent: boolean };
export type Plan = { action: "send"; channels: Channel[] } | { action: "defer" | "drop" };

export function isQuiet(hour: number, { from, to }: { from: number; to: number }): boolean {
  // A window such as 22 to 7 wraps past midnight.
  return from <= to ? hour >= from && hour < to : hour >= from || hour < to;
}

export function createPlanner(preferences: ReadonlyMap<string, Preferences>) {
  const planned = new Set<string>();

  return (request: Request, localHour: number): Plan => {
    if (planned.has(request.id)) return { action: "drop" };
    const user = preferences.get(request.userId);
    if (!user || user.channels.length === 0) return { action: "drop" };
    if (!request.urgent && user.quietHours && isQuiet(localHour, user.quietHours)) {
      return { action: "defer" };
    }
    planned.add(request.id);
    return { action: "send", channels: user.channels };
  };
}
