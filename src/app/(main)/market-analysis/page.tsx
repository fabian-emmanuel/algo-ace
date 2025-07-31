import { AnalyzerForm } from "@/components/market-analysis/analyzer-form";

export default function MarketAnalysisPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">
          AI Market Analyzer
        </h1>
        <p className="text-muted-foreground">
          Identify trading opportunities with AI-powered analysis of market data.
        </p>
      </header>
      <AnalyzerForm />
    </div>
  );
}
