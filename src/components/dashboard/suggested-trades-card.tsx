import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Zap } from "lucide-react";

const suggestions = [
  {
    ticker: "MSFT",
    action: "BUY",
    reason: "Strong upward trend and positive news sentiment.",
    icon: TrendingUp
  },
  {
    ticker: "AMD",
    action: "SELL",
    reason: "Reached resistance level, potential pullback.",
    icon: TrendingDown
  },
];

export function SuggestedTradesCard() {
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
                     <Badge variant={trade.action === "BUY" ? "default" : "destructive"} className={trade.action === 'BUY' ? 'bg-accent text-accent-foreground' : ''}>{trade.action}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{trade.reason}</p>
                </div>
              </div>
              <Button size="sm" variant="outline">
                Execute
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
