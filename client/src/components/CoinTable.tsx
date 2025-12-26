import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Star, TrendingUp, TrendingDown } from "lucide-react";
import { Sparkline } from "./Sparkline";
import type { MarketCoin } from "@/hooks/use-market-data";
import { useWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from "@/hooks/use-watchlist";
import { cn } from "@/lib/utils";

interface CoinTableProps {
  coins: MarketCoin[];
  isLoading: boolean;
}

export function CoinTable({ coins, isLoading }: CoinTableProps) {
  const { data: watchlist } = useWatchlist();
  const addToWatchlist = useAddToWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  // Helper to check if coin is in watchlist
  const getWatchlistId = (coinId: string) => {
    return watchlist?.find((w) => w.coinId === coinId)?.id;
  };

  const toggleWatchlist = (e: React.MouseEvent, coin: MarketCoin) => {
    e.stopPropagation();
    const watchlistId = getWatchlistId(coin.id);
    
    if (watchlistId) {
      removeFromWatchlist.mutate(watchlistId);
    } else {
      addToWatchlist.mutate({
        coinId: coin.id,
        name: coin.name,
        symbol: coin.symbol,
      });
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: value < 1 ? 4 : 2,
      maximumFractionDigits: value < 1 ? 6 : 2,
    }).format(value);
  };

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="w-full h-16 bg-card/50 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/50 bg-card/30 backdrop-blur-xl overflow-hidden shadow-2xl">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent border-border/50">
            <TableHead className="w-[50px]">Rank</TableHead>
            <TableHead className="w-[50px]"></TableHead>
            <TableHead>Coin</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-right">24h Change</TableHead>
            <TableHead className="text-right hidden md:table-cell">Market Cap</TableHead>
            <TableHead className="text-right hidden lg:table-cell">Last 7 Days</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {coins.map((coin) => {
            const isPositive = (coin.price_change_percentage_24h || 0) >= 0;
            const inWatchlist = !!getWatchlistId(coin.id);
            const isPending = addToWatchlist.isPending || removeFromWatchlist.isPending;

            return (
              <TableRow 
                key={coin.id} 
                className="hover:bg-muted/30 border-border/50 transition-colors group"
              >
                <TableCell className="font-medium text-muted-foreground">
                  {coin.market_cap_rank}
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 hover:bg-transparent hover:scale-110 transition-transform"
                    disabled={isPending}
                    onClick={(e) => toggleWatchlist(e, coin)}
                  >
                    <Star 
                      className={cn(
                        "h-4 w-4 transition-colors",
                        inWatchlist 
                          ? "fill-yellow-400 text-yellow-400" 
                          : "text-muted-foreground/50 group-hover:text-yellow-400"
                      )} 
                    />
                  </Button>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img 
                      src={coin.image} 
                      alt={coin.name} 
                      className="w-8 h-8 rounded-full shadow-lg"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground font-display">{coin.name}</span>
                      <span className="text-xs text-muted-foreground uppercase">{coin.symbol}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {formatCurrency(coin.current_price)}
                </TableCell>
                <TableCell className="text-right">
                  <div className={cn(
                    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold",
                    isPositive 
                      ? "bg-green-500/10 text-green-500" 
                      : "bg-red-500/10 text-red-500"
                  )}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {Math.abs(coin.price_change_percentage_24h || 0).toFixed(2)}%
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono text-muted-foreground hidden md:table-cell">
                  {formatMarketCap(coin.market_cap)}
                </TableCell>
                <TableCell className="text-right hidden lg:table-cell py-2">
                  <div className="flex justify-end">
                    <Sparkline 
                      data={coin.sparkline_in_7d.price} 
                      isPositive={isPositive}
                    />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
