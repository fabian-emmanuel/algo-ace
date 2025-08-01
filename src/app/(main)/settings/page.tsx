import { BrokerageForm } from "@/components/settings/brokerage-form";
import { LlmForm } from "@/components/settings/llm-form";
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
          Manage your account and API connections.
        </p>
      </header>
      <div className="space-y-6">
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
        <Card>
          <CardHeader>
            <CardTitle>LLM Configuration</CardTitle>
            <CardDescription>
              Provide your API key for the generative AI model.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LlmForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
