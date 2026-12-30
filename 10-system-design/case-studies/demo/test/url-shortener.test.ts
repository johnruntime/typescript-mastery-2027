import assert from "node:assert/strict";
import { test } from "node:test";
import { base62, createShortener } from "../src/url-shortener.ts";

test("URL shortener", () => {
  assert.equal(base62(0n), "0");
  assert.equal(base62(62n), "10");
  let id = 1000n;
  const shortener = createShortener(() => id++);
  const code = shortener.shorten("https://example.com/a", 100);
  assert.equal(shortener.resolve(code, 99), "https://example.com/a");
  assert.equal(shortener.resolve(code, 100), undefined);
  assert.throws(() => shortener.shorten("javascript:alert(1)"), /Only http/);
});
