import { eq } from "drizzle-orm";
import { db } from "../client";
import { settingsLanguages } from "../schema/settingsLanguages";

type NewSettingsLanguage = typeof settingsLanguages.$inferInsert;
type SettingsLanguageChanges = Partial<Omit<NewSettingsLanguage, "id">>;

export async function getSettingsLanguages() { return db.select().from(settingsLanguages); }
export async function getSettingsLanguageById(id: number) {
  const [language] = await db.select().from(settingsLanguages).where(eq(settingsLanguages.id, id)).limit(1);
  return language ?? null;
}
export async function createSettingsLanguage(language: NewSettingsLanguage) {
  const [created] = await db.insert(settingsLanguages).values(language).returning();
  return created;
}
export async function updateSettingsLanguage(id: number, changes: SettingsLanguageChanges) {
  if (!Object.keys(changes).length) throw new Error("No changes provided for update");
  const [updated] = await db.update(settingsLanguages).set(changes).where(eq(settingsLanguages.id, id)).returning();
  return updated ?? null;
}
export async function deleteSettingsLanguage(id: number) { await db.delete(settingsLanguages).where(eq(settingsLanguages.id, id)); }
