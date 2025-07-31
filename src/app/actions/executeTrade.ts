"use server";

import { executeTrade, type ExecuteTradeInput } from "@/ai/flows/execute-trade";
import { z } from "zod";

const schema = z.object({
    ticker: z.string(),
    action: z.enum(['BUY', 'SELL']),
    quantity: z.number(),
});

export async function executeTradeAction(input: ExecuteTradeInput) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        const result = await executeTrade(validatedInput.data);
        return result;
    } catch(e: any) {
        console.error(e);
        throw new Error("Failed to execute trade. Please try again.");
    }
}
