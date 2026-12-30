import assert from "node:assert/strict";
import { test } from "node:test";
import { createTranscode, masterPlaylist, signPath, verifyPath } from "../src/video.ts";

test("playlist, transcode progress and signed paths", () => {
  const playlist = masterPlaylist([{ name: "720p", width: 1280, height: 720, bandwidth: 3000000 }]);
  assert.match(playlist, /^#EXTM3U\n.*BANDWIDTH=3000000,RESOLUTION=1280x720\n720p\/index.m3u8\n$/);

  const job = createTranscode(2, ["720p"]);
  assert.equal(job.complete("720p", 0), false);
  assert.equal(job.complete("720p", 0), false);
  assert.equal(job.complete("720p", 1), true);
  assert.throws(() => job.complete("4k", 0), RangeError);

  const signed = signPath("/v/1/index.m3u8", 1000, "secret");
  assert.equal(verifyPath(signed, "secret", 999), true);
  assert.equal(verifyPath(signed, "secret", 1000), false);
  assert.equal(verifyPath(signed.replace("/v/1/", "/v/2/"), "secret", 999), false);
});
