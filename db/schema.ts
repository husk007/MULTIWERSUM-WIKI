import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const wikiEntries = sqliteTable("wiki_entries", {
  id: text("id").primaryKey(),
  kind: text("kind").notNull(),
  data: text("data").notNull(),
  revision: integer("revision").notNull().default(1),
  updatedAt: text("updated_at").notNull(),
});
export const wikiHistory = sqliteTable("wiki_history", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  entryId: text("entry_id").notNull(),
  data: text("data").notNull(),
  revision: integer("revision").notNull(),
  savedAt: text("saved_at").notNull(),
});
