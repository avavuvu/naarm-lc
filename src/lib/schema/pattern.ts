import { pgTable, text } from "drizzle-orm/pg-core";
import { user } from "./auth";

export const pattern = pgTable("pattern", {
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  pattern: text("pattern")
    .notNull()
});
