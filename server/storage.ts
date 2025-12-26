import { db } from "./db";
import {
  watchlist,
  type InsertWatchlistItem,
  type WatchlistItem
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getWatchlist(): Promise<WatchlistItem[]>;
  addToWatchlist(item: InsertWatchlistItem): Promise<WatchlistItem>;
  removeFromWatchlist(id: number): Promise<void>;
  getWatchlistItemByCoinId(coinId: string): Promise<WatchlistItem | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getWatchlist(): Promise<WatchlistItem[]> {
    return await db.select().from(watchlist);
  }

  async getWatchlistItemByCoinId(coinId: string): Promise<WatchlistItem | undefined> {
    const [item] = await db.select().from(watchlist).where(eq(watchlist.coinId, coinId));
    return item;
  }

  async addToWatchlist(insertItem: InsertWatchlistItem): Promise<WatchlistItem> {
    const [item] = await db.insert(watchlist).values(insertItem).returning();
    return item;
  }

  async removeFromWatchlist(id: number): Promise<void> {
    await db.delete(watchlist).where(eq(watchlist.id, id));
  }
}

export const storage = new DatabaseStorage();
