import assert from "node:assert/strict";
import { test } from "node:test";
import { MongoClient } from "mongodb";
import { addNote, createNotes, findNote } from "../src/notes.ts";

test("MongoDB validation, indexes and owner scoping", async (t) => {
  const client = new MongoClient(process.env.MONGODB_URL ?? "mongodb://localhost:27017", {
    serverSelectionTimeoutMS: 5000,
  });
  t.after(() => client.close());
  const db = client.db("course_test");
  await db.dropDatabase();
  const notes = await createNotes(db);

  const note = { ownerId: "u1", title: "First", tags: ["ts"] };
  const id = await addNote(notes, note);
  assert.ok(id);
  assert.equal(await addNote(notes, note), null);
  await assert.rejects(addNote(notes, { ...note, ownerId: { $ne: null } }));
  await assert.rejects(notes.insertOne({ ownerId: "u1", title: "x".repeat(101), tags: [] }));

  assert.equal((await findNote(notes, "u1", id))?.title, "First");
  assert.equal(await findNote(notes, "u2", id), null);
  assert.equal(await findNote(notes, "u1", "bad-id"), null);
});
