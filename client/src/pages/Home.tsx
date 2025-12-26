import { useState } from "react";
import { useMarketData } from "@/hooks/use-market-data";
import { useWatchlist } from "@/hooks/use-watchlist";
import { CoinTable } from "@/components/CoinTable";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Wallet, LayoutGrid, Loader2, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Home() {
  const { data: allCoins, isLoading: isLoadingMarket, error } = useMarketData();
  const { data: watchlist } = useWatchlist();
  const [search, setSearch] = useState("");

  // Filter logic
  const filteredCoins = allCoins?.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.symbol.toLowerCase().includes(search.toLowerCase())
  ) || [];

  const watchlistCoins = filteredCoins.filter(c => 
    watchlist?.some(w => w.coinId === c.id)
  );

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-secondary/30 border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 p-20 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                Crypto Market
              </h1>
              <p className="text-muted-foreground text-lg">
                Real-time tracking of top cryptocurrencies
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 flex flex-col items-center min-w-[120px]">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Market Cap</span>
                <span className="text-xl font-bold font-mono text-primary-foreground/90">
                  $2.4T
                </span>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 flex flex-col items-center min-w-[120px]">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">24h Vol</span>
                <span className="text-xl font-bold font-mono text-primary-foreground/90">
                  $84B
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 -mt-8">
        {error ? (
          <Card className="p-8 text-center border-destructive/50 bg-destructive/10">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h3 className="text-xl font-bold text-destructive mb-2">Failed to load market data</h3>
            <p className="text-muted-foreground">The CoinGecko API might be rate limited or down. Please try again later.</p>
          </Card>
        ) : (
          <div className="space-y-6 animate-in">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-[350px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search coins..." 
                  className="pl-9 h-11 bg-card/50 border-border/50 focus:bg-card transition-all rounded-xl"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="bg-card/40 border border-border/50 p-1 rounded-xl mb-6">
                <TabsTrigger value="all" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2">
                  <LayoutGrid className="w-4 h-4" /> All Coins
                </TabsTrigger>
                <TabsTrigger value="watchlist" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2">
                  <Wallet className="w-4 h-4" /> Watchlist
                  {watchlist?.length ? (
                    <span className="bg-background/20 px-1.5 py-0.5 rounded-full text-[10px] font-bold">
                      {watchlist.length}
                    </span>
                  ) : null}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <CoinTable coins={filteredCoins} isLoading={isLoadingMarket} />
              </TabsContent>

              <TabsContent value="watchlist">
                {watchlistCoins.length > 0 ? (
                  <CoinTable coins={watchlistCoins} isLoading={isLoadingMarket} />
                ) : (
                  <div className="text-center py-20 bg-card/20 rounded-2xl border border-dashed border-border/50">
                    <div className="bg-muted/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Wallet className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Your watchlist is empty</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto mt-2">
                      Star your favorite coins to track them here.
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>
    </div>
  );
}
