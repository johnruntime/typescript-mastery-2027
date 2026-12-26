import assert from "node:assert/strict";

type Book = { readonly isbn: string; name: string; subtitle?: string };

const title = (book: Book): string =>
  book.subtitle === undefined ? book.name : `${book.name}: ${book.subtitle}`;

assert.equal(title({ isbn: "1", name: "Types" }), "Types");
assert.equal(title({ isbn: "2", name: "Types", subtitle: "Intro" }), "Types: Intro");
