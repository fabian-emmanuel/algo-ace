'use server';
/**
 * @fileOverview AI flow to suggest assets to trade based on market conditions.
 *
 * - suggestStocksToTrade - Suggests a list of assets to trade.
 * - SuggestStocksToTradeOutput - The return type for the suggestStocksToTrade function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getModel } from '@/services/llm-service';

const SuggestStocksToTradeOutputSchema = z.object({
  symbols: z.array(z.string()).describe('A list of symbols (stock tickers or currency pairs) to consider for trading.'),
});
export type SuggestStocksToTradeOutput = z.infer<typeof SuggestStocksToTradeOutputSchema>;

export async function suggestStocksToTrade(): Promise<SuggestStocksToTradeOutput> {
  return suggestStocksToTradeFlow();
}

const prompt = ai.definePrompt({
  name: 'suggestStocksToTradePrompt',
  output: {schema: SuggestStocksToTradeOutputSchema},
  prompt: `You are a world-class financial analyst. Based on the current overall market sentiment and major economic news, suggest 3 to 5 assets that present interesting trading opportunities (either long or short) for today. Include a mix of US-based stock tickers and major Forex currency pairs (like EUR/USD, GBP/USD, USD/JPY). Just provide the symbols.`,
});

const suggestStocksToTradeFlow = ai.defineFlow(
  {
    name: 'suggestStocksToTradeFlow',
    outputSchema: SuggestStocksToTradeOutputSchema,
  },
  async () => {
    const {output} = await prompt({}, { model: getModel() });
    return output!;
  }
);
