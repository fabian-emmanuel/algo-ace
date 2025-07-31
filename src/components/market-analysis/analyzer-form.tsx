"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { analyzeMarketDataAction } from "@/app/actions/analyzeMarketData";
import type { AnalyzeMarketDataOutput } from "@/ai/flows/analyze-market-data";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Wand2, TrendingUp } from "lucide-react";

const formSchema = z.object({
  symbol: z.string().min(1, { message: "Asset symbol is required." }),
  newsSentiment: z.string().optional(),
  technicalIndicators: z.string().optional(),
  historicalData: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function AnalyzerForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeMarketDataOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symbol: "",
      newsSentiment: "",
      technicalIndicators: "",
      historicalData: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const analysisResult = await analyzeMarketDataAction({
        ...data,
        newsSentiment: data.newsSentiment || "",
        technicalIndicators: data.technicalIndicators || "",
        historicalData: data.historicalData || "",
      });
      setResult(analysisResult);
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
          <CardTitle className="font-headline">Analyze Asset</CardTitle>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="symbol"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asset Symbol</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AAPL or EUR/USD" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="newsSentiment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>News Sentiment (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Positive earnings report..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="technicalIndicators"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Technical Indicators (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., RSI is oversold, MACD crossover..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="historicalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Historical Data (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Stock is up 20% over the last 3 months..." {...field} />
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
                Analyze
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="flex items-center justify-center">
        {loading && (
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p>AI is analyzing the data...</p>
          </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {result && (
          <Card className="w-full">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <TrendingUp className="text-primary"/>
                    Trading Opportunity
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-primary">{result.tradingOpportunity}</h3>
                <p className="text-muted-foreground mt-1">{result.rationale}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
