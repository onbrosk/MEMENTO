import {
  integer,
  sqliteTable,
  text
} from "drizzle-orm/sqlite-core";

export const bookLanguages = sqliteTable("book_languages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  language: text("language").notNull(),
});
