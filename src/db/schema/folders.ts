import { integer, pgTable, text } from "drizzle-orm/pg-core";

export const folders = pgTable("folders", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
});
