'use server';
/**
 * @fileOverview A trade execution AI agent.
 *
 * - executeTrade - A function that handles the trade execution process.
 * - ExecuteTradeInput - The input type for the executeTrade function.
 * - ExecuteTradeOutput - The return type for the executeTrade function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { executeTrade as executeBrokerageTrade } from '@/services/brokerage-service';
import { getModel } from '@/services/llm-service';

const ExecuteTradeInputSchema = z.object({
    symbol: z.string().describe('The symbol of the asset to trade (e.g. stock ticker or currency pair).'),
    action: z.enum(['BUY', 'SELL', 'HOLD']).describe('The action to take (BUY, SELL, or HOLD).'),
    quantity: z.number().describe('The number of shares or units to trade.'),
});
export type ExecuteTradeInput = z.infer<typeof ExecuteTradeInputSchema>;

const ExecuteTradeOutputSchema = z.object({
  success: z.boolean().describe('Whether the trade was executed successfully.'),
  message: z.string().describe('A message detailing the result of the trade execution.'),
  pl: z.number().optional().describe("Profit or loss from the trade, if applicable."),
});
export type ExecuteTradeOutput = z.infer<typeof ExecuteTradeOutputSchema>;

export async function executeTrade(input: ExecuteTradeInput): Promise<ExecuteTradeOutput> {
  return executeTradeFlow(input);
}

const executeTradeTool = ai.defineTool(
    {
        name: 'executeTrade',
        description: 'Executes a trade on the brokerage account.',
        inputSchema: ExecuteTradeInputSchema,
        outputSchema: ExecuteTradeOutputSchema,
    },
    async (input) => {
        if (input.action === 'HOLD') {
            return { success: true, message: `Holding position for ${input.symbol}.` };
        }
        return executeBrokerageTrade(input);
    }
);

const executeTradeFlow = ai.defineFlow(
  {
    name: 'executeTradeFlow',
    inputSchema: ExecuteTradeInputSchema,
    outputSchema: ExecuteTradeOutputSchema,
  },
  async (input) => {
    
    if (input.action === 'HOLD') {
      return { success: true, message: `Holding position for ${input.symbol}. No action taken.` };
    }
    
    const {output} = await ai.generate({
        prompt: `Execute the following trade: ${input.action} ${input.quantity} of ${input.symbol}.`,
        tools: [executeTradeTool],
        model: getModel(),
    });

    const toolRequest = output?.choices[0].message.toolRequest;
    if (!toolRequest) {
        // Handle cases where the model doesn't call the tool
        // For this app, we will manually call it as a fallback.
        console.warn("LLM did not generate a tool request. Manually executing trade.");
        const result = await executeBrokerageTrade(input);
        return result;
    }

    const toolResponse = await ai.runTool(toolRequest);
    const result = toolResponse.output as ExecuteTradeOutput;

    return result;
  }
);
