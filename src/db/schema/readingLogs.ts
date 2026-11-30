import {
  integer,
  pgTable,
  timestamp
} from "drizzle-orm/pg-core";
import { books } from "./books";

export const readingLogs = pgTable("reading_logs", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  amount: integer("amount").notNull(),
  bookId: integer("book_id")
    .notNull()
    .references(() => books.id),
});
