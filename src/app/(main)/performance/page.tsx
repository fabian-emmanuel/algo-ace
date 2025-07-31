import { PerformanceChart } from "@/components/performance/performance-chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PerformancePage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">
          Historical Performance
        </h1>
        <p className="text-muted-foreground">
          Visualize past trading performance to evaluate the AI's effectiveness.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Value Over Time</CardTitle>
          <CardDescription>
            Performance history for the last 6 months.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PerformanceChart />
        </CardContent>
      </Card>
    </div>
  );
}
