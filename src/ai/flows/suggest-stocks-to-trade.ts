'use server';
/**
 * @fileOverview AI flow to suggest stocks to trade based on market conditions.
 *
 * - suggestStocksToTrade - Suggests a list of stocks to trade.
 * - SuggestStocksToTradeOutput - The return type for the suggestStocksToTrade function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestStocksToTradeOutputSchema = z.object({
  tickers: z.array(z.string()).describe('A list of ticker symbols to consider for trading.'),
});
export type SuggestStocksToTradeOutput = z.infer<typeof SuggestStocksToTradeOutputSchema>;

export async function suggestStocksToTrade(): Promise<SuggestStocksToTradeOutput> {
  return suggestStocksToTradeFlow();
}

const prompt = ai.definePrompt({
  name: 'suggestStocksToTradePrompt',
  output: {schema: SuggestStocksToTradeOutputSchema},
  prompt: `You are a world-class financial analyst. Based on the current overall market sentiment and major economic news, suggest 3 to 5 US-based stock tickers that present interesting trading opportunities (either long or short) for today. Just provide the tickers.`,
});

const suggestStocksToTradeFlow = ai.defineFlow(
  {
    name: 'suggestStocksToTradeFlow',
    outputSchema: SuggestStocksToTradeOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
