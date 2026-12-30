export type Load = {
  dailyActiveUsers: number;
  requestsPerUserPerDay: number;
  writeRatio: number; // share of requests that store something
  bytesPerWrite: number;
  peakFactor: number;
  retentionDays: number;
};

export function estimate(load: Load) {
  const perDay = load.dailyActiveUsers * load.requestsPerUserPerDay;
  const averageRps = perDay / 86_400;
  return {
    averageRps,
    peakRps: averageRps * load.peakFactor,
    peakWriteRps: averageRps * load.peakFactor * load.writeRatio,
    storageBytes: perDay * load.writeRatio * load.bytesPerWrite * load.retentionDays,
  };
}

// Availability of parts that must all work, and of redundant copies.
export const serial = (...parts: number[]) => parts.reduce((all, part) => all * part, 1);
export const redundant = (one: number, copies: number) => 1 - (1 - one) ** copies;
export const downtimeMinutesPerYear = (availability: number) => (1 - availability) * 525_600;
