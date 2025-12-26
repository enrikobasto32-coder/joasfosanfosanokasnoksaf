import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

// Zod schema for CoinGecko API response (partial)
const coinGeckoItemSchema = z.object({
  id: z.string(),
  symbol: z.string(),
  name: z.string(),
  image: z.string(),
  current_price: z.number(),
  market_cap: z.number(),
  market_cap_rank: z.number(),
  price_change_percentage_24h: z.number().nullable(),
  total_volume: z.number(),
  sparkline_in_7d: z.object({
    price: z.array(z.number()),
  }),
});

export type MarketCoin = z.infer<typeof coinGeckoItemSchema>;

export function useMarketData() {
  return useQuery({
    queryKey: ["market-data"],
    queryFn: async () => {
      // Free API has rate limits, but usually works for simple demos.
      // In production, you'd proxy this through your backend or use a key.
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h"
      );
      
      if (!res.ok) {
        throw new Error("Failed to fetch market data from CoinGecko");
      }
      
      const data = await res.json();
      return z.array(coinGeckoItemSchema).parse(data);
    },
    refetchInterval: 60000, // Refresh every minute
    staleTime: 30000,
  });
}
