'use server';

/**
 * @fileOverview An autonomous trading agent that analyzes market data and executes trades.
 *
 * - autoTrade - A function that orchestrates the analysis and trading process.
 * - AutoTraderInput - The input type for the autoTrade function.
 * - AutoTraderOutput - The return type for the autoTrade function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { analyzeMarketData, AnalyzeMarketDataInput } from './analyze-market-data';
import { executeTrade, ExecuteTradeInput } from './execute-trade';

const AutoTraderInputSchema = z.object({
  ticker: z.string().describe('The ticker symbol of the stock to trade.'),
});
export type AutoTraderInput = z.infer<typeof AutoTraderInputSchema>;

const AutoTraderOutputSchema = z.object({
    ticker: z.string(),
    action: z.string(),
    rationale: z.string(),
    tradeMessage: z.string().optional(),
});
export type AutoTraderOutput = z.infer<typeof AutoTraderOutputSchema>;

const analysisPrompt = ai.definePrompt({
    name: 'autoTraderAnalysisPrompt',
    input: { schema: z.object({ analysis: z.string(), ticker: z.string() }) },
    output: { schema: z.object({
        action: z.enum(['BUY', 'SELL', 'HOLD']),
        rationale: z.string(),
        quantity: z.number().optional(),
    }) },
    prompt: `You are a trading decision-maker. Based on the following analysis for {{{ticker}}}, decide whether to BUY, SELL, or HOLD.
    
    If you decide to BUY or SELL, specify a quantity between 1 and 100 shares. If you decide to HOLD, do not specify a quantity.
    Provide a short rationale for your decision.

    Analysis:
    {{{analysis}}}
    `,
});


export async function autoTrade(input: AutoTraderInput): Promise<AutoTraderOutput> {
  return autoTradeFlow(input);
}

const autoTradeFlow = ai.defineFlow(
  {
    name: 'autoTradeFlow',
    inputSchema: AutoTraderInputSchema,
    outputSchema: AutoTraderOutputSchema,
  },
  async (input) => {
    // 1. Analyze Market Data
    const analysisInput: AnalyzeMarketDataInput = {
        ...input,
        newsSentiment: "latest market news", // In a real app, you'd fetch this
        technicalIndicators: "RSI, MACD", // In a real app, you'd calculate this
        historicalData: "past 3 months performance" // In a real app, you'd fetch this
    };
    const analysisResult = await analyzeMarketData(analysisInput);

    // 2. Decide on an action
    const decisionResult = await analysisPrompt({
        analysis: `${analysisResult.tradingOpportunity} Rationale: ${analysisResult.rationale}`,
        ticker: input.ticker,
    });
    const decision = decisionResult.output!;

    // 3. Execute Trade (or not)
    const executeInput: ExecuteTradeInput = {
        ticker: input.ticker,
        action: decision.action,
        quantity: decision.quantity || 0,
    };
    const executionResult = await executeTrade(executeInput);

    return {
        ticker: input.ticker,
        action: decision.action,
        rationale: decision.rationale,
        tradeMessage: executionResult.message,
    };
  }
);
