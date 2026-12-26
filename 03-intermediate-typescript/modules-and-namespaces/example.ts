import assert from "node:assert/strict";

import { describe, type Product } from "./product.ts";

const pen: Product = { name: "Pen", cents: 150 };
assert.equal(describe(pen), "Pen: 1.50");
console.log("modules-and-namespaces: ok");
