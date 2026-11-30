import {
  integer,
  sqliteTable,
  primaryKey
} from "drizzle-orm/sqlite-core";
import { tags } from "./tags";
import { books } from "./books";

export const bookTags = sqliteTable(
  "book_tags",
  {
    tagId: integer("tag_id")
      .notNull()
      .references(() => tags.id),
    bookId: integer("book_id")
      .notNull()
      .references(() => books.id),
  },
  (table) => [primaryKey({ columns: [table.tagId, table.bookId] })],
);
