import {
  integer,
  pgTable,
  text
} from "drizzle-orm/pg-core";

export const bookLanguages = pgTable("book_languages", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  language: text("language").notNull(),
});
