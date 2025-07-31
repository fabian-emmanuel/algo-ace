import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bell, Target, TrendingDown } from "lucide-react";

const alerts = [
  {
    id: 1,
    title: "Profit Target Reached: AAPL",
    description: "Sell order for 25 shares of AAPL executed at $215.00.",
    type: "profit",
    icon: Target,
  },
  {
    id: 2,
    title: "Stop-Loss Triggered: NVDA",
    description: "Sell order for 5 shares of NVDA executed at $118.00.",
    type: "loss",
    icon: TrendingDown,
  },
];

export function AlertsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Bell className="text-primary"/>
            Alerts
        </CardTitle>
        <CardDescription>
            Critical event notifications for your portfolio.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alertItem) => (
          <Alert key={alertItem.id} className={alertItem.type === 'profit' ? 'border-green-500/50' : 'border-red-500/50'}>
            <alertItem.icon className={`h-4 w-4 ${alertItem.type === 'profit' ? 'text-green-400' : 'text-red-400'}`} />
            <AlertTitle className="font-bold">{alertItem.title}</AlertTitle>
            <AlertDescription>{alertItem.description}</AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  );
}
