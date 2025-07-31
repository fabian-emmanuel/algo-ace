'use server';

/**
 * @fileOverview An autonomous trading agent that analyzes market data and executes trades.
 *
 * - autoTrade - A function that orchestrates the analysis and trading process for a single stock.
 * - runAutoTrader - A function that gets stock suggestions and runs the auto-trader for each.
 * - AutoTraderInput - The input type for the autoTrade function.
 * - AutoTraderOutput - The return type for the autoTrade function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { analyzeMarketData, AnalyzeMarketDataInput } from './analyze-market-data';
import { executeTrade, ExecuteTradeInput } from './execute-trade';
import { suggestStocksToTrade } from './suggest-stocks-to-trade';

const AutoTraderInputSchema = z.object({
  ticker: z.string().describe('The ticker symbol of the stock to trade.'),
});
export type AutoTraderInput = z.infer<typeof AutoTraderInputSchema>;

const AutoTraderOutputSchema = z.object({
    ticker: z.string(),
    action: z.string(),
    rationale: z.string(),
    tradeMessage: z.string().optional(),
    pl: z.number().optional().describe("Profit or loss from the trade, if applicable."),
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
        pl: executionResult.pl,
    };
  }
);


const RunAutoTraderOutputSchema = z.array(AutoTraderOutputSchema);
export type RunAutoTraderOutput = z.infer<typeof RunAutoTraderOutputSchema>;

export async function runAutoTrader(): Promise<RunAutoTraderOutput> {
    return runAutoTraderFlow();
}

const runAutoTraderFlow = ai.defineFlow(
    {
      name: 'runAutoTraderFlow',
      outputSchema: RunAutoTraderOutputSchema,
    },
    async () => {
      // 1. Get stock suggestions
      const suggestions = await suggestStocksToTrade();
      const tickers = suggestions.tickers;
  
      if (!tickers || tickers.length === 0) {
        return [];
      }
      
      console.log(`Auto-trader received suggestions: ${tickers.join(', ')}`);
  
      // 2. Run auto-trade for each ticker in parallel
      const tradePromises = tickers.map(ticker => autoTrade({ ticker }));
      const results = await Promise.all(tradePromises);
  
      return results;
    }
  );