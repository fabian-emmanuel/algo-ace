"use client";

import { createContext, useContext, useState, useRef, ReactNode, useEffect } from 'react';
import { autoTraderAction } from "@/app/actions/autoTrader";
import type { AutoTraderOutput } from "@/ai/flows/auto-trader";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, MinusCircle, Hand, BrainCircuit, AlertTriangle } from 'lucide-react';

interface LogEntry extends AutoTraderOutput {
    timestamp: string;
    icon: React.ElementType;
}

interface AutoTraderContextType {
    isRunning: boolean;
    logs: LogEntry[];
    error: string | null;
    startTrading: () => void;
    stopTrading: () => void;
}

const AutoTraderContext = createContext<AutoTraderContextType | undefined>(undefined);

const getIcon = (action: string) => {
    switch(action) {
        case 'BUY': return PlusCircle;
        case 'SELL': return MinusCircle;
        case 'HOLD': return Hand;
        case 'ERROR': return AlertTriangle;
        default: return BrainCircuit;
    }
}

export function AutoTraderProvider({ children }: { children: ReactNode }) {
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
        console.log("Auto-trader stopped.");
    };

    const startTrading = () => {
        console.log("Auto-trader starting...");
        setIsRunning(true);
        setLogs([]);
        setError(null);

        const run = async () => {
            console.log("Executing auto-trader run...");
            try {
                const results = await autoTraderAction();
                const newLogs: LogEntry[] = results.map(result => ({
                    ...result,
                    timestamp: new Date().toLocaleTimeString(),
                    icon: getIcon(result.action),
                }));
                
                setLogs(prev => [...newLogs, ...prev]);
            } catch (e: any) {
                const errorMessage = e.message || "An unknown error occurred.";
                setError(errorMessage);
                toast({
                    title: "A Critical Error Occurred",
                    description: errorMessage,
                    variant: "destructive"
                });
                stopTrading();
            }
        }
        
        run(); // Run once immediately
        intervalRef.current = setInterval(run, 30000); // Then every 30 seconds
    };

    useEffect(() => {
        // Cleanup on provider unmount
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    const value = {
        isRunning,
        logs,
        error,
        startTrading,
        stopTrading,
    };

    return (
        <AutoTraderContext.Provider value={value}>
            {children}
        </AutoTraderContext.Provider>
    );
}

export function useAutoTrader() {
    const context = useContext(AutoTraderContext);
    if (context === undefined) {
        throw new Error('useAutoTrader must be used within an AutoTraderProvider');
    }
    return context;
}
