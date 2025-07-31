"use server";

import { autoTrade, type AutoTraderInput } from "@/ai/flows/auto-trader";
import { z } from "zod";

const schema = z.object({
  ticker: z.string().min(1, "Ticker is required."),
});

export async function autoTraderAction(input: AutoTraderInput) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        const result = await autoTrade(validatedInput.data);
        return result;
    } catch(e) {
        console.error(e);
        throw new Error("Failed to run auto-trader. Please try again.");
    }
}
