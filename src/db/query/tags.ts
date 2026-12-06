import { eq } from "drizzle-orm";
import { db } from "../client";
import { tags } from "../schema/tags";

type NewTag = typeof tags.$inferInsert;
type TagChanges = Partial<Omit<NewTag, "id">>;

export async function getTags() { return db.select().from(tags); }
export async function getTagById(id: number) {
  const [tag] = await db.select().from(tags).where(eq(tags.id, id)).limit(1);
  return tag ?? null;
}
export async function createTag(tag: NewTag) {
  const [created] = await db.insert(tags).values(tag).returning();
  return created;
}
export async function updateTag(id: number, changes: TagChanges) {
  if (!Object.keys(changes).length) throw new Error("No changes provided for update");
  const [updated] = await db.update(tags).set(changes).where(eq(tags.id, id)).returning();
  return updated ?? null;
}
export async function deleteTag(id: number) { await db.delete(tags).where(eq(tags.id, id)); }
