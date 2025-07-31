import { AssessorForm } from "@/components/risk-assessment/assessor-form";

export default function RiskAssessmentPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">
          AI Risk Assessor
        </h1>
        <p className="text-muted-foreground">
          Assess your risk tolerance to receive a personalized investment profile.
        </p>
      </header>
      <AssessorForm />
    </div>
  );
}
