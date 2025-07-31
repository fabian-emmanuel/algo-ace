import { BrokerageForm } from "@/components/settings/brokerage-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your account and brokerage connections.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Brokerage Integration</CardTitle>
          <CardDescription>
            Connect to your brokerage account to execute trades automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BrokerageForm />
        </CardContent>
      </Card>
    </div>
  );
}
