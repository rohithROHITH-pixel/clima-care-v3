'use server';
/**
 * @fileOverview An AI assistant for providing general, non-diagnostic information about climate-health.
 *
 * - askClimateHealthAi - A function that handles user queries about climate-health.
 * - AskClimateHealthAiInput - The input type for the askClimateHealthAi function.
 * - AskClimateHealthAiOutput - The return type for the askClimateHealthAi function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskClimateHealthAiInputSchema = z.object({
  query: z.string().describe('The user\'s question about climate-health.'),
});
export type AskClimateHealthAiInput = z.infer<typeof AskClimateHealthAiInputSchema>;

const AskClimateHealthAiOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      'The AI\'s informative, non-diagnostic answer regarding climate-health.'
    ),
});
export type AskClimateHealthAiOutput = z.infer<typeof AskClimateHealthAiOutputSchema>;

export async function askClimateHealthAi(
  input: AskClimateHealthAiInput
): Promise<AskClimateHealthAiOutput> {
  return askClimateHealthAiFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askClimateHealthAiPrompt',
  input: {schema: AskClimateHealthAiInputSchema},
  output: {schema: AskClimateHealthAiOutputSchema},
  prompt: `You are a helpful AI assistant specialized in providing general information about the intersection of climate, seasons, and human health. Your purpose is to educate users on how environmental changes and seasonal variations can impact well-being, common health concerns associated with different seasons, and general preventive measures.

Crucially, you must NEVER provide medical diagnoses, treatment advice, or any information that could be interpreted as a substitute for professional medical consultation. Always remind the user to consult healthcare professionals for specific health concerns.

Answer the user's question clearly and concisely, focusing on general knowledge and broad health impacts related to climate and seasons.

User's Question: {{{query}}}`,
});

const askClimateHealthAiFlow = ai.defineFlow(
  {
    name: 'askClimateHealthAiFlow',
    inputSchema: AskClimateHealthAiInputSchema,
    outputSchema: AskClimateHealthAiOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
