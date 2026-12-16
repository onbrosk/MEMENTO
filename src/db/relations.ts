import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  books: {
    bookLanguage: r.one.bookLanguages({
      from: r.bookLanguages.id,
      to: r.books.languageId,
    }),
    author: r.one.authors({
      from: r.books.authorId,
      to: r.authors.id,
    }),
    folder: r.one.folders({
      from: r.books.folderId,
      to: r.folders.id
    })
  },

  bookTags: {
    tag: r.one.tags({
      from: r.bookTags.tagId,
      to: r.tags.id
    }),
    book: r.one.books({
      from: r.bookTags.bookId,
      to: r.books.id
    }),
  },

  settings: {
    settingsLanguage: r.one.settingsLanguages({
      from: r.settingsLanguages.id,
      to: r.settings.languageId,
    }),
  },
}));
