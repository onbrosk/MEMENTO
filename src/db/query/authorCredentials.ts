import { eq } from "drizzle-orm";
import { db } from "../client";
import { authorCredentials } from "../schema/authorCredentials";

type NewAuthorCredential = typeof authorCredentials.$inferInsert;
type AuthorCredentialChanges = Partial<Omit<NewAuthorCredential, "id">>;

export async function getAuthorCredentials() { return db.select().from(authorCredentials); }
export async function getAuthorCredentialById(id: number) {
  const [row] = await db.select().from(authorCredentials).where(eq(authorCredentials.id, id)).limit(1);
  return row ?? null;
}
export async function createAuthorCredential(value: NewAuthorCredential) {
  const [created] = await db.insert(authorCredentials).values(value).returning();
  return created;
}
export async function updateAuthorCredential(id: number, changes: AuthorCredentialChanges) {
  if (!Object.keys(changes).length) throw new Error("No changes provided for update");
  const [updated] = await db.update(authorCredentials).set(changes).where(eq(authorCredentials.id, id)).returning();
  return updated ?? null;
}
export async function deleteAuthorCredential(id: number) { await db.delete(authorCredentials).where(eq(authorCredentials.id, id)); }
