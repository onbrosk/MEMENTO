import { createBookLanguage, getBookLanguages } from "./query/booksLanguages";
import { createFolder, getFolders } from "./query/folders";

export async function seedDefaultData() {
  const [folders, languages] = await Promise.all([
    getFolders(),
    getBookLanguages(),
  ]);

  if (!folders.some((folder) => folder.name === "Uncategorized")) {
    await createFolder({ name: "Reading" });
  }

  if (!languages.some((language) => language.language === "English")) {
    await createBookLanguage({ language: "English" });
  }
}
