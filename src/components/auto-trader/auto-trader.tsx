"use client";

import { useAutoTrader } from "@/context/auto-trader-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, Play, Square, BrainCircuit, Hand, MinusCircle, PlusCircle, ServerCrash, ArrowUpRight, ArrowDownRight, AlertTriangle } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

export function AutoTrader() {
  const { 
    isRunning, 
    logs, 
    error, 
    startTrading, 
    stopTrading 
  } = useAutoTrader();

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
                        <div key={i} className={cn("flex items-start gap-4 p-3 rounded-lg", log.action === 'ERROR' ? 'bg-destructive/20' : 'bg-secondary/50')}>
                            <log.icon className={cn("h-6 w-6 mt-1", log.action === 'ERROR' ? 'text-destructive' : 'text-primary')}/>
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
                                {log.error && <p className="text-xs text-destructive/90 mt-1">Error: {log.error}</p>}
                            </div>
                        </div>
                    ))}
                    {error && (
                        <div className="flex items-start gap-4 p-3 rounded-lg bg-destructive/20 border border-destructive/50">
                             <ServerCrash className="h-6 w-6 text-destructive mt-1"/>
                             <div className="flex-1">
                                <p className="font-semibold text-destructive">Critical System Error</p>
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
