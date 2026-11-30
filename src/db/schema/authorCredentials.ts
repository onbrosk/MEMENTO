import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { authors } from "./authors";

export const authorCredentials = sqliteTable("author_credentials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  authorId: integer("author_id")
    .notNull()
    .references(() => authors.id),
  credential: text("credential"),
  position: text("position"),
  displayOrder: integer("display_order"),
});
