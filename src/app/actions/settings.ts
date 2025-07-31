
"use server";

import { setBrokerageCredentials, type BrokerageCredentials } from "@/services/brokerage-service";
import { z } from "zod";

const schema = z.object({
  platform: z.enum(["mt4", "mt5"]),
  login: z.string().min(1, { message: "Login is required." }),
  password: z.string().min(1, { message: "Password is required." }),
  server: z.string().min(1, { message: "Server is required." }),
});

export async function updateBrokerageAction(input: BrokerageCredentials) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        setBrokerageCredentials(validatedInput.data);
        return { success: true, message: `Brokerage credentials updated for ${validatedInput.data.platform.toUpperCase()}.` };
    } catch(e: any) {
        console.error(e);
        throw new Error("Failed to update credentials. Please try again.");
    }
}
