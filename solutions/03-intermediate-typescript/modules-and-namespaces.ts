import assert from "node:assert/strict";

type Todo = { title: string; done: boolean };

export const complete = (todo: Todo): Todo => ({ ...todo, done: true });

assert.equal(complete({ title: "x", done: false }).done, true);
