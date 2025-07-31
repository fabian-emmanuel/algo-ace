"use server";

import { setBrokerageCredentials } from "@/services/brokerage-service";
import { z } from "zod";

const schema = z.object({
  apiKey: z.string().min(1, { message: "API Key is required." }),
  secretKey: z.string().min(1, { message: "Secret Key is required." }),
});

export async function updateBrokerageAction(input: { apiKey: string, secretKey: string }) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        setBrokerageCredentials(validatedInput.data);
        return { success: true, message: "Brokerage credentials updated." };
    } catch(e: any) {
        console.error(e);
        throw new Error("Failed to update credentials. Please try again.");
    }
}
