"use server";

import { setBrokerageCredentials } from "@/services/brokerage-service";
import { z } from "zod";

const schema = z.object({
  login: z.string().min(1, { message: "Login is required." }),
  password: z.string().min(1, { message: "Password is required." }),
  server: z.string().min(1, { message: "Server is required." }),
});

export async function updateBrokerageAction(input: { login: string, password: string, server: string }) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        setBrokerageCredentials(validatedInput.data);
        return { success: true, message: "Brokerage credentials updated for MT5." };
    } catch(e: any) {
        console.error(e);
        throw new Error("Failed to update credentials. Please try again.");
    }
}
