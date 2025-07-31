import { AutoTrader } from "@/components/auto-trader/auto-trader";

export default function AutoTraderPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">
          AI Auto-Trader
        </h1>
        <p className="text-muted-foreground">
          Let the AI trade for you. Enter a stock ticker to begin.
        </p>
      </header>
      <AutoTrader />
    </div>
  );
}
