"use server";

import { assessRiskTolerance, type AssessRiskToleranceInput } from "@/ai/flows/assess-risk-tolerance";
import { z } from "zod";

const schema = z.object({
    questionnaire: z.string().min(10, "Questionnaire response is too short."),
});

export async function assessRiskToleranceAction(input: AssessRiskToleranceInput) {
    const validatedInput = schema.safeParse(input);
    if (!validatedInput.success) {
        throw new Error("Invalid input.");
    }
    
    try {
        const result = await assessRiskTolerance(validatedInput.data);
        return result;
    } catch(e) {
        console.error(e);
        throw new Error("Failed to assess risk tolerance. Please try again.");
    }
}
