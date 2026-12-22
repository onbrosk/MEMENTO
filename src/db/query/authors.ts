import { eq, like } from "drizzle-orm";
import { db } from "../client";
import { authors } from "../schema/authors";

type NewAuthor = typeof authors.$inferInsert;
type AuthorChanges = Partial<Omit<NewAuthor, "id">>;

export type Author = Awaited<ReturnType<typeof searchAuthorsByName>>[number];

export async function searchAuthorsByName(search: string) {
  const pattern = `%${search.trim()}%`;
  return db.select().from(authors).where(like(authors.name, pattern)).limit(1);
}

export async function searchAuthorByName(search: string) {
  const pattern = `%${search.trim()}%`;
  return db.select().from(authors).where(like(authors.name, pattern));
}

export async function getAuthors() {
  return db.select().from(authors);
}

export async function getAuthorById(id: number) {
  const [author] = await db
    .select()
    .from(authors)
    .where(eq(authors.id, id))
    .limit(1);

  return author ?? null;
}

export async function createAuthor(author: NewAuthor) {
  const [createdAuthor] = await db.insert(authors).values(author).returning();
  return createdAuthor;
}

export async function updateAuthor(id: number, changes: AuthorChanges) {
  if (Object.keys(changes).length === 0) {
    throw new Error("No changes provided for update");
  }

  const [updateAuthor] = await db
    .update(authors)
    .set(changes)
    .where(eq(authors.id, id))
    .returning();

  return updateAuthor ?? null;
}

export async function deleteAuthor(id: number) {
  await db.delete(authors).where(eq(authors.id, id));
}
