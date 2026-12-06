import { eq } from "drizzle-orm";
import { db } from "../client";
import { settings } from "../schema/settings";

type NewSettings = typeof settings.$inferInsert;
type SettingsChanges = Partial<Omit<NewSettings, "id">>;

export async function getSettings() { return db.select().from(settings); }
export async function getSettingsById(id: number) {
  const [row] = await db.select().from(settings).where(eq(settings.id, id)).limit(1);
  return row ?? null;
}
export async function createSettings(value: NewSettings) {
  const [created] = await db.insert(settings).values(value).returning();
  return created;
}
export async function updateSettings(id: number, changes: SettingsChanges) {
  if (!Object.keys(changes).length) throw new Error("No changes provided for update");
  const [updated] = await db.update(settings).set(changes).where(eq(settings.id, id)).returning();
  return updated ?? null;
}
export async function deleteSettings(id: number) { await db.delete(settings).where(eq(settings.id, id)); }
