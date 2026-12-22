import {
  integer,
  sqliteTable,
} from "drizzle-orm/sqlite-core";
import { books } from "./books";

export const readingLogs = sqliteTable("reading_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ttimestamp: integer("timestamp", { mode: "timestamp_ms" })
  .$defaultFn(() => new Date())
  .notNull(),
  amount: integer("amount").notNull(),
  bookId: integer("book_id")
    .notNull()
    .references(() => books.id),
});
