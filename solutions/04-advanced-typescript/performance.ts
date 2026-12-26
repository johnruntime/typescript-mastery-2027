import assert from "node:assert/strict";

interface Base {
  id: string;
}
interface User extends Base {
  name: string;
}

const user: User = { id: "1", name: "A" };
assert.equal(user.id, "1");
