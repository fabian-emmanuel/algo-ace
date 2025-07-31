"use server";

import { runAutoTrader, type AutoTraderOutput } from "@/ai/flows/auto-trader";

export async function autoTraderAction(): Promise<AutoTraderOutput[]> {
    try {
        const result = await runAutoTrader();
        return result;
    } catch(e) {
        console.error(e);
        throw new Error("Failed to run auto-trader. Please try again.");
    }
}
