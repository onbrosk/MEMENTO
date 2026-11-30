import {
  integer,
  pgTable,
  text
} from "drizzle-orm/pg-core";

export const authors = pgTable("authors", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  surname: text("surname").notNull(),
});
