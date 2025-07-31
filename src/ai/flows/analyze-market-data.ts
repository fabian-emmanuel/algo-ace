'use server';

/**
 * @fileOverview AI-powered market analysis flow.
 *
 * - analyzeMarketData - Analyzes real-time market data and news sentiment to identify potential trading opportunities.
 * - AnalyzeMarketDataInput - The input type for the analyzeMarketData function.
 * - AnalyzeMarketDataOutput - The return type for the analyzeMarketData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getStockPrice } from '@/services/brokerage-service';

const getStockPriceTool = ai.defineTool(
    {
      name: 'getStockPrice',
      description: 'Returns the current market value of a stock.',
      inputSchema: z.object({
        ticker: z.string().describe('The ticker symbol of the stock.'),
      }),
      outputSchema: z.number(),
    },
    async (input) => {
      return getStockPrice(input.ticker);
    }
);

const AnalyzeMarketDataInputSchema = z.object({
  ticker: z.string().describe('The ticker symbol of the stock to analyze.'),
  newsSentiment: z.string().describe('The news sentiment for the stock.'),
  technicalIndicators: z.string().describe('The technical indicators for the stock.'),
  historicalData: z.string().describe('The historical data for the stock.'),
});
export type AnalyzeMarketDataInput = z.infer<typeof AnalyzeMarketDataInputSchema>;

const AnalyzeMarketDataOutputSchema = z.object({
  tradingOpportunity: z.string().describe('The identified trading opportunity.'),
  rationale: z.string().describe('The rationale behind the trading opportunity.'),
});
export type AnalyzeMarketDataOutput = z.infer<typeof AnalyzeMarketDataOutputSchema>;

export async function analyzeMarketData(input: AnalyzeMarketDataInput): Promise<AnalyzeMarketDataOutput> {
  return analyzeMarketDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMarketDataPrompt',
  input: {schema: AnalyzeMarketDataInputSchema},
  output: {schema: AnalyzeMarketDataOutputSchema},
  tools: [getStockPriceTool],
  prompt: `You are a world-class financial analyst. Analyze the provided market data and news sentiment to identify potential trading opportunities for the given stock.\n\nTicker Symbol: {{{ticker}}}\nNews Sentiment: {{{newsSentiment}}}\nTechnical Indicators: {{{technicalIndicators}}}\nHistorical Data: {{{historicalData}}}\n\nBased on this information, identify a potential trading opportunity and provide a rationale for it. Consider factors such as price trends, news events, and technical signals. If you need the current price of a stock, use the getStockPrice tool.\n\nTrading Opportunity: \nRationale: `,
});

const analyzeMarketDataFlow = ai.defineFlow(
  {
    name: 'analyzeMarketDataFlow',
    inputSchema: AnalyzeMarketDataInputSchema,
    outputSchema: AnalyzeMarketDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
