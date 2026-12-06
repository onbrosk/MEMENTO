import { and, eq } from "drizzle-orm";
import { db } from "../client";
import { bookTags } from "../schema/bookTags";

type NewBookTag = typeof bookTags.$inferInsert;

export async function getBookTags() {
  return db.select().from(bookTags);
}

export async function getBookTagsByBookId(bookId: number) {
  return db.select().from(bookTags).where(eq(bookTags.bookId, bookId));
}

export async function getBookTagsByTagId(tagId: number) {
  return db.select().from(bookTags).where(eq(bookTags.tagId, tagId));
}

export async function getBookTag(bookId: number, tagId: number) {
  const [bookTag] = await db.select().from(bookTags).where(
    and(eq(bookTags.bookId, bookId), eq(bookTags.tagId, tagId)),
  ).limit(1);
  return bookTag ?? null;
}

export async function createBookTag(bookTag: NewBookTag) {
  const [created] = await db.insert(bookTags).values(bookTag).returning();
  return created;
}

export async function deleteBookTag(bookId: number, tagId: number) {
  await db.delete(bookTags).where(
    and(eq(bookTags.bookId, bookId), eq(bookTags.tagId, tagId)),
  );
}
