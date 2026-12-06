import { eq } from "drizzle-orm";
import { db } from "../client";
import { books } from "../schema/books";

type NewBook = typeof books.$inferInsert;
type BookChanges = Partial<Omit<NewBook, "id">>;

export async function getBooks() {
  return db.select().from(books);
}

export async function getBookById(id: number) {
  const [book] = await db.select().from(books).where(eq(books.id, id)).limit(1);

  return book ?? null;
}

export async function createBook(book: NewBook) {
  const [createdBook] = await db.insert(books).values(book).returning();
  return createdBook;
}

export async function updateBook(id: number, changes: BookChanges) {
  if (Object.keys(changes).length === 0) {
    throw new Error("No changes provided for update");
  }

  const [updateBook] = await db
    .update(books)
    .set(changes)
    .where(eq(books.id, id))
    .returning();

  return updateBook ?? null;
}

export async function deleteBook(id: number) {
  await db.delete(books).where(eq(books.id, id));
}
