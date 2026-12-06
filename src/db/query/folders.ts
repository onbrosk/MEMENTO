import { eq } from "drizzle-orm";
import { db } from "../client";
import { folders } from "../schema/folders";

type NewFolder = typeof folders.$inferInsert;
type FolderChanges = Partial<Omit<NewFolder, "id">>;

export async function getFolders() { return db.select().from(folders); }
export async function getFolderById(id: number) {
  const [folder] = await db.select().from(folders).where(eq(folders.id, id)).limit(1);
  return folder ?? null;
}
export async function createFolder(folder: NewFolder) {
  const [created] = await db.insert(folders).values(folder).returning();
  return created;
}
export async function updateFolder(id: number, changes: FolderChanges) {
  if (!Object.keys(changes).length) throw new Error("No changes provided for update");
  const [updated] = await db.update(folders).set(changes).where(eq(folders.id, id)).returning();
  return updated ?? null;
}
export async function deleteFolder(id: number) { await db.delete(folders).where(eq(folders.id, id)); }
