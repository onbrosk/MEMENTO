import { eq } from "drizzle-orm";
import { db } from "../client";
import { readingLogs } from "../schema/readingLogs";

type NewReadingLog = typeof readingLogs.$inferInsert;
type ReadingLogChanges = Partial<Omit<NewReadingLog, "id">>;

export async function getReadingLogs() { return db.select().from(readingLogs); }
export async function getReadingLogById(id: number) {
  const [log] = await db.select().from(readingLogs).where(eq(readingLogs.id, id)).limit(1);
  return log ?? null;
}
export async function createReadingLog(log: NewReadingLog) {
  const [created] = await db.insert(readingLogs).values(log).returning();
  return created;
}
export async function updateReadingLog(id: number, changes: ReadingLogChanges) {
  if (!Object.keys(changes).length) throw new Error("No changes provided for update");
  const [updated] = await db.update(readingLogs).set(changes).where(eq(readingLogs.id, id)).returning();
  return updated ?? null;
}
export async function deleteReadingLog(id: number) { await db.delete(readingLogs).where(eq(readingLogs.id, id)); }
