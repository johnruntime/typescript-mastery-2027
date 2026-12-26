import assert from "node:assert/strict";

import { readFileSync } from "node:fs";
import { join } from "node:path";

const pkg = JSON.parse(readFileSync(join(import.meta.dirname, "../../package.json"), "utf8"));
assert.equal(pkg.type, "module");
