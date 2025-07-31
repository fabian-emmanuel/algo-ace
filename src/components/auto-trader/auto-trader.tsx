"use client";

import { useState, useRef, useEffect } from "react";
import { autoTraderAction } from "@/app/actions/autoTrader";
import type { AutoTraderOutput } from "@/ai/flows/auto-trader";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, Play, Square, BrainCircuit, Hand, MinusCircle, PlusCircle, ServerCrash, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "../ui/scroll-area";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";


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

  const startTrading = async () => {
    setIsRunning(true);
    setLogs([]);
    setError(null);

    const run = async () => {
        try {
            const results = await autoTraderAction();
            const newLogs: LogEntry[] = results.map(result => ({
                ...result,
                timestamp: new Date().toLocaleTimeString(),
                icon: getIcon(result.action),
            }));
            
            setLogs(prev => [...newLogs, ...prev]);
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
    intervalRef.current = setInterval(run, 30000); // Then every 30 seconds
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline">Auto-Trader Control</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Click Start to allow the AI to autonomously select, analyze, and trade stocks and currencies based on market conditions. The activity log will show its decisions in real-time.
            </p>
        </CardContent>
        <CardFooter className="flex gap-2">
            <Button onClick={startTrading} disabled={isRunning} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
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
      </Card>
      
      <Card className="lg:col-span-2">
          <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                  <BrainCircuit className="text-primary"/>
                  Activity Log
              </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[30rem] w-full">
                {logs.length === 0 && !isRunning && (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                        <BrainCircuit className="h-12 w-12" />
                        <p>Logs will appear here when the trader is running.</p>
                    </div>
                )}
                {isRunning && logs.length === 0 && (
                     <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p>AI is selecting assets to analyze...</p>
                    </div>
                )}
                <div className="space-y-4">
                    {logs.map((log, i) => (
                        <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-secondary/50">
                            <log.icon className="h-6 w-6 text-primary mt-1"/>
                            <div className="flex-1 space-y-1">
                                <div className="flex justify-between items-start">
                                  <p className="font-semibold">{log.action} {log.symbol} <span className="text-xs text-muted-foreground font-mono">({log.timestamp})</span></p>
                                  {log.pl !== undefined && (
                                    <Badge variant={log.pl >= 0 ? "default" : "destructive"} className={cn("text-xs", log.pl >= 0 ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30')}>
                                      {log.pl >= 0 ? <ArrowUpRight className="h-3 w-3 mr-1"/> : <ArrowDownRight className="h-3 w-3 mr-1"/>}
                                      P/L: ${log.pl.toFixed(2)}
                                    </Badge>
                                  )}
                                </div>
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
