import { eq } from "drizzle-orm";
import { db } from "../client";
import { bookLanguages } from "../schema/booksLanguages";

type NewBookLanguage = typeof bookLanguages.$inferInsert;
type BookLanguageChanges = Partial<Omit<NewBookLanguage, "id">>;

export async function getBookLanguages() {
  return db.select().from(bookLanguages);
}

export async function getBookLanguageById(id: number) {
  const [language] = await db.select().from(bookLanguages).where(eq(bookLanguages.id, id)).limit(1);
  return language ?? null;
}

export async function createBookLanguage(language: NewBookLanguage) {
  const [createdLanguage] = await db.insert(bookLanguages).values(language).returning();
  return createdLanguage;
}

export async function updateBookLanguage(id: number, changes: BookLanguageChanges) {
  if (Object.keys(changes).length === 0) throw new Error("No changes provided for update");
  const [updatedLanguage] = await db.update(bookLanguages).set(changes).where(eq(bookLanguages.id, id)).returning();
  return updatedLanguage ?? null;
}

export async function deleteBookLanguage(id: number) {
  await db.delete(bookLanguages).where(eq(bookLanguages.id, id));
}
