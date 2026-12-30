export type Entry = { account: string; cents: number };
type Transaction = { key: string; entries: readonly Entry[] };

// Double entry: each transaction sums to zero, so money is moved and never created.
export function createLedger() {
  const transactions = new Map<string, Transaction>();
  const fingerprint = (entries: readonly Entry[]) =>
    JSON.stringify(entries.map((e) => [e.account, e.cents]));

  return {
    post(key: string, entries: readonly Entry[]): "posted" | "duplicate" {
      if (entries.length < 2 || entries.some((e) => !Number.isSafeInteger(e.cents))) {
        throw new RangeError("Invalid entries");
      }
      if (entries.reduce((sum, e) => sum + e.cents, 0) !== 0) {
        throw new Error("Transaction does not balance");
      }
      const existing = transactions.get(key);
      if (existing) {
        if (fingerprint(existing.entries) !== fingerprint(entries)) {
          throw new Error("Key reused with different entries");
        }
        return "duplicate";
      }
      // Entries are copied and never edited; corrections are new transactions.
      transactions.set(key, { key, entries: entries.map((e) => ({ ...e })) });
      return "posted";
    },
    balance(account: string): number {
      let total = 0;
      for (const { entries } of transactions.values()) {
        for (const entry of entries) if (entry.account === account) total += entry.cents;
      }
      return total;
    },
  };
}
