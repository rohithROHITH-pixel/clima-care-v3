'use server';
/**
 * @fileOverview An AI flow for providing educational information about symptoms related to seasonal changes.
 *
 * - analyzeSymptoms - A function that analyzes user symptoms in the context of a season.
 * - AnalyzeSymptomsInput - The input type for the analyzeSymptoms function.
 * - AnalyzeSymptomsOutput - The return type for the analyzeSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSymptomsInputSchema = z.object({
  symptoms: z.string().describe('The symptoms described by the user.'),
  season: z.string().describe('The current season (e.g., Summer, Rainy, Winter).'),
});
export type AnalyzeSymptomsInput = z.infer<typeof AnalyzeSymptomsInputSchema>;

const AnalyzeSymptomsOutputSchema = z.object({
  analysis: z.string().describe('Educational analysis of the symptoms in a seasonal context.'),
  potentialConcerns: z.array(z.string()).describe('List of potential seasonal health concerns (non-diagnostic).'),
  recommendedActions: z.array(z.string()).describe('General wellness actions or home-care tips.'),
  urgency: z.enum(['low', 'medium', 'high']).describe('General urgency level based on described symptoms.'),
  disclaimer: z.string().describe('A mandatory medical disclaimer.'),
});
export type AnalyzeSymptomsOutput = z.infer<typeof AnalyzeSymptomsOutputSchema>;

export async function analyzeSymptoms(
  input: AnalyzeSymptomsInput
): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSymptomsPrompt',
  input: {schema: AnalyzeSymptomsInputSchema},
  output: {schema: AnalyzeSymptomsOutputSchema},
  prompt: `You are a seasonal health information assistant. A user is describing symptoms they are experiencing during the {{{season}}} season.

Your task is to provide educational, non-diagnostic information. You must:
1. Explain how these symptoms might relate to the environmental factors of the {{{season}}}.
2. List potential common seasonal issues that match these symptoms (e.g., heat exhaustion in summer, allergies in spring, flu in winter).
3. Suggest general, safe wellness actions (hydration, rest, environment control).
4. Determine a general urgency level based on the description.
5. ALWAYS include a disclaimer that this is not medical advice and a professional should be consulted.

Symptoms: {{{symptoms}}}
Season: {{{season}}}

Crucially, do NOT diagnose the user. Use phrases like "These symptoms are often associated with..." or "In the context of {{{season}}}, it might be helpful to consider...".`,
});

const analyzeSymptomsFlow = ai.defineFlow(
  {
    name: 'analyzeSymptomsFlow',
    inputSchema: AnalyzeSymptomsInputSchema,
    outputSchema: AnalyzeSymptomsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
