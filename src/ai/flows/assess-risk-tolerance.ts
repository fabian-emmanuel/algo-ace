'use server';

/**
 * @fileOverview A risk assessment AI agent.
 *
 * - assessRiskTolerance - A function that handles the risk assessment process.
 * - AssessRiskToleranceInput - The input type for the assessRiskTolerance function.
 * - AssessRiskToleranceOutput - The return type for the assessRiskTolerance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getModel } from '@/services/llm-service';

const AssessRiskToleranceInputSchema = z.object({
  questionnaire: z
    .string()
    .describe("A questionnaire filled by the user to assess risk tolerance."),
});
export type AssessRiskToleranceInput = z.infer<typeof AssessRiskToleranceInputSchema>;

const AssessRiskToleranceOutputSchema = z.object({
  riskProfile: z.string().describe("A personalized risk profile based on the questionnaire, determining appropriate investment strategies and position sizes."),
});
export type AssessRiskToleranceOutput = z.infer<typeof AssessRiskToleranceOutputSchema>;

export async function assessRiskTolerance(input: AssessRiskToleranceInput): Promise<AssessRiskToleranceOutput> {
  return assessRiskToleranceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessRiskTolerancePrompt',
  input: {schema: AssessRiskToleranceInputSchema},
  output: {schema: AssessRiskToleranceOutputSchema},
  prompt: `You are an expert financial advisor specializing in assessing risk tolerance.

You will use the questionnaire to create a personalized risk profile that determines appropriate investment strategies and position sizes. The risk profile should align with the user's comfort level.

Questionnaire: {{{questionnaire}}}`,
});

const assessRiskToleranceFlow = ai.defineFlow(
  {
    name: 'assessRiskToleranceFlow',
    inputSchema: AssessRiskToleranceInputSchema,
    outputSchema: AssessRiskToleranceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input, { model: getModel() });
    return output!;
  }
);
