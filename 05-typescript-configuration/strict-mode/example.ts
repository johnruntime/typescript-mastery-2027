import assert from "node:assert/strict";

type Settings = { theme?: string };

const themes: string[] = ["dark"];
const second = themes[1]; // string | undefined
assert.equal(second ?? "default", "default");

const settings: Settings = {};
export function mistake(): void {
  // @ts-expect-error: exactOptionalPropertyTypes forbids an explicit undefined
  settings.theme = undefined;
}
assert.equal("theme" in settings, false);
console.log("strict-mode: ok");
