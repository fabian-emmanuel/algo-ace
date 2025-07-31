"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { autoTraderAction } from "@/app/actions/autoTrader";
import type { AutoTraderOutput } from "@/ai/flows/auto-trader";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Play, Square, BrainCircuit, Hand, Grab, MinusCircle, PlusCircle, ServerCrash } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "../ui/scroll-area";


const formSchema = z.object({
  ticker: z.string().min(1, { message: "Ticker symbol is required." }),
});

type FormData = z.infer<typeof formSchema>;

interface LogEntry extends AutoTraderOutput {
    timestamp: string;
    icon: React.ElementType;
}

const getIcon = (action: string) => {
    switch(action) {
        case 'BUY': return PlusCircle;
        case 'SELL': return MinusCircle;
        case 'HOLD': return Hand;
        default: return BrainCircuit;
    }
}

export function AutoTrader() {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { ticker: "GOOGL" },
  });

  const stopTrading = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  };
  
  useEffect(() => {
    // Stop trading when the component unmounts
    return () => stopTrading();
  }, []);

  const onSubmit = async (data: FormData) => {
    setIsRunning(true);
    setLogs([]);
    setError(null);

    const run = async () => {
        try {
            const result = await autoTraderAction(data);
            const newLog: LogEntry = {
                ...result,
                timestamp: new Date().toLocaleTimeString(),
                icon: getIcon(result.action),
            };
            setLogs(prev => [newLog, ...prev]);
        } catch (e: any) {
            setError(e.message);
            toast({
                title: "An Error Occurred",
                description: e.message,
                variant: "destructive"
            });
            stopTrading();
        }
    }
    
    await run(); // Run once immediately
    intervalRef.current = setInterval(run, 15000); // Then every 15 seconds
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline">Auto-Trader Control</CardTitle>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="ticker"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ticker Symbol</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AAPL" {...field} disabled={isRunning} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button type="submit" disabled={isRunning} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                {isRunning ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Play className="mr-2 h-4 w-4" />
                )}
                Start
              </Button>
              <Button type="button" variant="outline" onClick={stopTrading} disabled={!isRunning} className="w-full">
                  <Square className="mr-2 h-4 w-4" />
                  Stop
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <Card className="lg:col-span-2">
          <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                  <BrainCircuit className="text-primary"/>
                  Activity Log
              </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96 w-full">
                {logs.length === 0 && !isRunning && (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                        <BrainCircuit className="h-12 w-12" />
                        <p>Logs will appear here when the trader is running.</p>
                    </div>
                )}
                {isRunning && logs.length === 0 && (
                     <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p>Waiting for first analysis...</p>
                    </div>
                )}
                <div className="space-y-4">
                    {logs.map((log, i) => (
                        <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-secondary/50">
                            <log.icon className="h-6 w-6 text-primary mt-1"/>
                            <div className="flex-1">
                                <p className="font-semibold">{log.action} {log.ticker} <span className="text-xs text-muted-foreground font-mono">({log.timestamp})</span></p>
                                <p className="text-sm text-muted-foreground">{log.rationale}</p>
                                {log.tradeMessage && <p className="text-xs text-primary/80 mt-1">{log.tradeMessage}</p>}
                            </div>
                        </div>
                    ))}
                    {error && (
                        <div className="flex items-start gap-4 p-3 rounded-lg bg-destructive/20 border border-destructive/50">
                             <ServerCrash className="h-6 w-6 text-destructive mt-1"/>
                             <div className="flex-1">
                                <p className="font-semibold text-destructive">Error Occurred</p>
                                <p className="text-sm text-destructive/80">{error}</p>
                             </div>
                        </div>
                    )}
                </div>
            </ScrollArea>
          </CardContent>
      </Card>
    </div>
  );
}
