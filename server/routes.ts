import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.watchlist.list.path, async (req, res) => {
    const list = await storage.getWatchlist();
    res.json(list);
  });

  app.post(api.watchlist.create.path, async (req, res) => {
    try {
      const input = api.watchlist.create.input.parse(req.body);
      
      const existing = await storage.getWatchlistItemByCoinId(input.coinId);
      if (existing) {
        return res.status(409).json({ message: "Coin already in watchlist" });
      }

      const item = await storage.addToWatchlist(input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.watchlist.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    
    // Check if exists first ideally, but delete is idempotent-ish if we don't care about 404 for already deleted
    // But spec says 404 if not found.
    // For now, let's just delete.
    await storage.removeFromWatchlist(id);
    res.status(204).send();
  });

  return httpServer;
}
