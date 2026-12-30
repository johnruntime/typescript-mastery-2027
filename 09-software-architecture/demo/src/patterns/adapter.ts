// Adapter: translate a third-party shape into the interface your code wants.
export interface Clock {
  now(): Date;
}

export type EpochLibrary = { epochSeconds(): number };

export const clockFromEpoch = (library: EpochLibrary): Clock => ({
  now: () => new Date(library.epochSeconds() * 1000),
});
