import {
  integer,
  pgTable,
  text
} from "drizzle-orm/pg-core";

export const settingsLanguages = pgTable("settings_languages", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  language: text("language").notNull(),
});
