import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function PortfolioSummaryCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Portfolio Summary</CardTitle>
        <CardDescription>Overview of your trading account.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col p-4 rounded-lg bg-secondary/50">
          <span className="text-sm text-muted-foreground">Portfolio Value</span>
          <span className="text-2xl font-bold text-primary">$125,430.50</span>
        </div>
        <div className="flex flex-col p-4 rounded-lg bg-secondary/50">
          <span className="text-sm text-muted-foreground">Today's P/L</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-green-400">
              +$1,820.77
            </span>
            <ArrowUpRight className="text-green-400" size={20} />
          </div>
        </div>
        <div className="flex flex-col p-4 rounded-lg bg-secondary/50">
          <span className="text-sm text-muted-foreground">All-time P/L</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-red-400">-$4,315.20</span>
            <ArrowDownRight className="text-red-400" size={20} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
