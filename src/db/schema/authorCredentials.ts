import {
  integer,
  pgTable,
  text
} from "drizzle-orm/pg-core";
import { authors } from "./authors";

export const authorCredentials = pgTable("author_credentials", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  authorId: integer("author_id")
    .notNull()
    .references(() => authors.id),
  credential: text("credential"),
  position: text("position"),
  displayOrder: integer("display_order"),
});
