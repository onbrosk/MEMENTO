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
  title: text("title"),
  authorId: integer("author_id").references(() => authors.id),
  isbn: text("isbn"),
  pages: integer("pages"),
  languageId: integer("language").references(() => bookLanguages.id),
  photosDir: text("photos_dir"),
  onPage: integer("on_page"),
  folderId: integer("folder_id").references(() => folders.id),
});
