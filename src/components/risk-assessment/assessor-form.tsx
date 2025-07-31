"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { assessRiskToleranceAction } from "@/app/actions/assessRiskTolerance";
import type { AssessRiskToleranceOutput } from "@/ai/flows/assess-risk-tolerance";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Wand2, UserCheck } from "lucide-react";

const formSchema = z.object({
  questionnaire: z.string().min(10, { message: "Please provide a more detailed response." }),
});

type FormData = z.infer<typeof formSchema>;

export function AssessorForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssessRiskToleranceOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      questionnaire: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const assessmentResult = await assessRiskToleranceAction(data);
      setResult(assessmentResult);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Risk Questionnaire</CardTitle>
          <CardDescription>Answer the questions to the best of your ability.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="questionnaire"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe your investment experience, financial goals, and reaction to a potential 20% market drop.</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I'm a beginner investor with a long-term goal of retirement... A 20% drop would make me nervous, but I'd likely hold my positions."
                        className="min-h-48"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Assess My Profile
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <div className="flex items-center justify-center">
        {loading && (
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p>AI is generating your risk profile...</p>
          </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {result && (
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <UserCheck className="text-primary" />
                Your Risk Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{result.riskProfile}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
