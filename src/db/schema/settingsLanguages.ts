import {
  integer,
  sqliteTable,
  text
} from "drizzle-orm/sqlite-core";

export const settingsLanguages = sqliteTable("settings_languages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  language: text("language").notNull(),
});
