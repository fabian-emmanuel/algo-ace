"use server";

import { analyzeMarketData, type AnalyzeMarketDataInput } from "@/ai/flows/analyze-market-data";
import { z } from "zod";

const schema = z.object({
  ticker: z.string().min(1, "Ticker is required."),
  newsSentiment: z.string(),
  technicalIndicators: z.string(),
  historicalData: z.string(),
});

export async function analyzeMarketDataAction(input: AnalyzeMarketDataInput) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        const result = await analyzeMarketData(validatedInput.data);
        return result;
    } catch(e) {
        console.error(e);
        throw new Error("Failed to analyze market data. Please try again.");
    }
}
