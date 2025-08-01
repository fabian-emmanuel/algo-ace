
"use server";

import { setLlmApiKey, type LlmCredentials } from "@/services/llm-service";
import { z } from "zod";

const schema = z.object({
  apiKey: z.string().min(1, { message: "API Key is required." }),
});

export async function updateLlmAction(input: LlmCredentials) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        setLlmApiKey(validatedInput.data);
        return { success: true, message: `LLM API Key has been set.` };
    } catch(e: any) {
        console.error(e);
        throw new Error("Failed to set API key. Please try again.");
    }
}
