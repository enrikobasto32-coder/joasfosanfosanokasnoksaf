import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const watchlist = pgTable("watchlist", {
  id: serial("id").primaryKey(),
  coinId: text("coin_id").notNull().unique(), // e.g. 'bitcoin'
  name: text("name").notNull(),
  symbol: text("symbol").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertWatchlistSchema = createInsertSchema(watchlist).omit({ id: true, createdAt: true });

export type WatchlistItem = typeof watchlist.$inferSelect;
export type InsertWatchlistItem = z.infer<typeof insertWatchlistSchema>;
