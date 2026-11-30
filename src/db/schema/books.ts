import {
  integer,
  pgTable,
  text,
  varchar
} from "drizzle-orm/pg-core";
import { bookLanguages } from "./booksLanguages";
import { authors } from "./authors";
import { folders } from "./folders";

export const books = pgTable("books", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  isbn: varchar("ISBN", { length: 20 }),
  pages: integer("pages"),
  language: integer("language").references(() => bookLanguages.id),
  authorId: integer("author_id").references(() => authors.id),
  photosDir: text("photos_dir"),
  onPage: integer("on_page"),
  folderId: integer("folder_id").references(() => folders.id),
});
