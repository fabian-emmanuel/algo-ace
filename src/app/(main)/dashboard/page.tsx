import { PortfolioSummaryCard } from "@/components/dashboard/portfolio-summary-card";
import { OpenPositionsTable } from "@/components/dashboard/open-positions-table";
import { SuggestedTradesCard } from "@/components/dashboard/suggested-trades-card";
import { AlertsCard } from "@/components/dashboard/alerts-card";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">
          Trade Dashboard
        </h1>
        <p className="text-muted-foreground">
          Real-time portfolio performance, open positions, and suggested trades.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <PortfolioSummaryCard />
          <SuggestedTradesCard />
          <AlertsCard />
        </div>
        <div className="flex flex-col">
           <OpenPositionsTable />
        </div>
      </div>
    </div>
  );
}
