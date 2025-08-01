
"use server";

import { setLlmCredentials, type LlmCredentials } from "@/services/llm-service";
import { z } from "zod";

const schema = z.object({
  apiKey: z.string().min(1, { message: "API Key is required." }),
  model: z.string().min(1, { message: "Please select a model." }),
});

export async function updateLlmAction(input: LlmCredentials) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        setLlmCredentials(validatedInput.data);
        return { success: true, message: `LLM settings have been updated.` };
    } catch(e: any) {
        console.error(e);
        throw new Error("Failed to set LLM settings. Please try again.");
    }
}
