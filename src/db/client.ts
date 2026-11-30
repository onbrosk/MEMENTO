import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";

const sqlite = openDatabaseSync("memento.db", {
  enableChangeListener: true,
});

export const db = drizzle(sqlite);
