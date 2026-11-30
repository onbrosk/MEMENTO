import {
  integer,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";
import { bookLanguages } from "./booksLanguages";
import { authors } from "./authors";
import { folders } from "./folders";

export const books = sqliteTable("books", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  isbn: text("ISBN"),
  pages: integer("pages"),
  language: integer("language").references(() => bookLanguages.id),
  authorId: integer("author_id").references(() => authors.id),
  photosDir: text("photos_dir"),
  onPage: integer("on_page"),
  folderId: integer("folder_id").references(() => folders.id),
});
