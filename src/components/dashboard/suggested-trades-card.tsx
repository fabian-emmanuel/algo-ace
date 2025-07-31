
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, TrendingDown, Zap, Loader2 } from "lucide-react";
import { executeTradeAction } from "@/app/actions/executeTrade";

const suggestions = [
  {
    ticker: "MSFT",
    action: "BUY",
    quantity: 10,
    reason: "Strong upward trend and positive news sentiment.",
    icon: TrendingUp
  },
  {
    ticker: "AMD",
    action: "SELL",
    quantity: 20,
    reason: "Reached resistance level, potential pullback.",
    icon: TrendingDown
  },
];

export function SuggestedTradesCard() {
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);

  const handleExecute = async (trade: (typeof suggestions)[0]) => {
    setLoading(trade.ticker);
    try {
      const result = await executeTradeAction({
        ticker: trade.ticker,
        action: trade.action as 'BUY' | 'SELL',
        quantity: trade.quantity,
      });

      if (result.success) {
        toast({
          title: "Trade Executed",
          description: result.message,
        });
      } else {
        toast({
          title: "Execution Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(null);
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Zap className="text-primary"/>
            Suggested Trades
        </CardTitle>
        <CardDescription>AI-powered suggestions based on market analysis.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {suggestions.map((trade) => (
            <li
              key={trade.ticker}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
            >
              <div className="flex items-center gap-4">
                <trade.icon
                  className={
                    trade.action === "BUY"
                      ? "text-green-400"
                      : "text-red-400"
                  }
                  size={24}
                />
                <div>
                  <div className="flex items-center gap-2">
                     <h3 className="font-bold">{trade.ticker}</h3>
                     <Badge variant={trade.action === "BUY" ? "default" : "destructive"} className={trade.action === 'BUY' ? 'bg-accent text-accent-foreground' : ''}>{trade.action} {trade.quantity}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{trade.reason}</p>
                </div>
              </div>
              <Button size="sm" variant="outline" onClick={() => handleExecute(trade)} disabled={loading === trade.ticker}>
                {loading === trade.ticker ? <Loader2 className="animate-spin" /> : "Execute"}
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
