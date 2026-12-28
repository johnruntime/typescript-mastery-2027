import { MongoServerError, ObjectId, type Collection, type Db } from "mongodb";
import { z } from "zod";

export const noteSchema = z.strictObject({
  ownerId: z.string().min(1),
  title: z.string().min(1).max(100),
  tags: z.array(z.string()).max(10),
});
export type Note = z.infer<typeof noteSchema>;

export async function createNotes(db: Db): Promise<Collection<Note>> {
  // The database enforces the shape too, whatever program writes to it.
  await db.createCollection<Note>("notes", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["ownerId", "title", "tags"],
        properties: {
          ownerId: { bsonType: "string" },
          title: { bsonType: "string", maxLength: 100 },
          tags: { bsonType: "array", maxItems: 10, items: { bsonType: "string" } },
        },
      },
    },
  });
  const notes = db.collection<Note>("notes");
  await notes.createIndex({ ownerId: 1, title: 1 }, { unique: true });
  return notes;
}

export async function addNote(notes: Collection<Note>, input: unknown): Promise<string | null> {
  // Parsing also blocks operator injection such as { ownerId: { $ne: null } }.
  const note = noteSchema.parse(input);
  try {
    const result = await notes.insertOne(note);
    return result.insertedId.toHexString();
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) return null; // duplicate
    throw error;
  }
}

export function findNote(notes: Collection<Note>, ownerId: string, id: string) {
  if (!ObjectId.isValid(id)) return Promise.resolve(null);
  return notes.findOne({ _id: new ObjectId(id), ownerId }); // always scope by owner
}
