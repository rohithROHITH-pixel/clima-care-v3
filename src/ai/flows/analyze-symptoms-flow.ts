'use server';
/**
 * @fileOverview An AI flow for providing educational information about symptoms related to seasonal changes.
 *
 * - analyzeSymptoms - A function that analyzes user symptoms in the context of a season.
 * - analyzeSummerSymptoms - A specialized version for the summer season including exposure windows.
 * - analyzeWinterSymptoms - A specialized version for the winter season including symptom progression.
 * - analyzeRainySymptoms - A specialized version for the rainy season including exposure pathways.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HeatExposureWindowSchema = z.object({
  timeSlot: z.string().describe('The time period (e.g., Early Morning, Midday).'),
  status: z.enum(['Safe', 'Caution', 'Avoid']).describe('The safety status for this time slot.'),
  explanation: z.string().describe('A 1-2 line explanation for this specific time slot based on symptoms.'),
});

const SymptomProgressionStepSchema = z.object({
  stage: z.string().describe('The stage of progression (e.g., Current, If Unmanaged, Warning Signs).'),
  description: z.string().describe('A brief description of what to expect.'),
  warningLevel: z.enum(['low', 'medium', 'high']).describe('The intensity/caution level.'),
});

const ExposurePathwaySchema = z.object({
  name: z.string().describe('The name of the exposure pathway (e.g., Stagnant Water, Mosquito Exposure).'),
  explanation: z.string().describe('A short AI explanation linking symptoms to this pathway.'),
  preventionHint: z.string().describe('A one-line prevention action.'),
});

const AnalyzeSymptomsInputSchema = z.object({
  symptoms: z.string().describe('The symptoms described by the user.'),
  season: z.string().describe('The current season (e.g., Summer, Rainy, Winter).'),
  isSummer: z.boolean().optional().describe('Flag to indicate if the season is summer.'),
  isWinter: z.boolean().optional().describe('Flag to indicate if the season is winter.'),
  isRainy: z.boolean().optional().describe('Flag to indicate if the season is rainy.'),
});
export type AnalyzeSymptomsInput = z.infer<typeof AnalyzeSymptomsInputSchema>;

const AnalyzeSymptomsOutputSchema = z.object({
  analysis: z.string().describe('Educational analysis of the symptoms in a seasonal context.'),
  potentialConcerns: z.array(z.string()).describe('List of potential seasonal health concerns (non-diagnostic).'),
  recommendedActions: z.array(z.string()).describe('General wellness actions or home-care tips.'),
  urgency: z.enum(['low', 'medium', 'high']).describe('General urgency level based on described symptoms.'),
  disclaimer: z.string().describe('A mandatory medical disclaimer.'),
  // Summer specific fields
  heatExposureWindows: z.array(HeatExposureWindowSchema).optional().describe('Time-based heat safety guidance (Summer only).'),
  // Winter specific fields
  symptomProgression: z.array(SymptomProgressionStepSchema).optional().describe('Winter symptom progression steps (Winter only).'),
  // Rainy specific fields
  exposurePathways: z.array(ExposurePathwaySchema).optional().describe('Rainy season exposure pathways linking symptoms to environment.'),
  confidence: z.number().min(0).max(100).optional().describe('AI confidence percentage in the analysis.'),
  safetyDisclaimer: z.string().optional().describe('Specific safety disclaimer for the seasonal analysis.'),
});
export type AnalyzeSymptomsOutput = z.infer<typeof AnalyzeSymptomsOutputSchema>;

export async function analyzeSymptoms(
  input: AnalyzeSymptomsInput
): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow(input);
}

export async function analyzeSummerSymptoms(symptoms: string): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow({ symptoms, season: 'Summer' });
}

export async function analyzeWinterSymptoms(symptoms: string): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow({ symptoms, season: 'Winter' });
}

export async function analyzeRainySymptoms(symptoms: string): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow({ symptoms, season: 'Rainy' });
}

const prompt = ai.definePrompt({
  name: 'analyzeSymptomsPrompt',
  input: {schema: AnalyzeSymptomsInputSchema},
  output: {schema: AnalyzeSymptomsOutputSchema},
  prompt: `You are a seasonal health information assistant. A user is describing symptoms during the {{{season}}} season.

Your task is to provide educational, non-diagnostic information.

{{#if isSummer}}
For Summer:
1. Infer the user's heat vulnerability level from their symptoms.
2. Generate a "Heat Exposure Window" for today with slots: Early Morning, Late Morning, Midday, Evening, Night.
3. Assign a status (Safe, Caution, Avoid) and provide an explanation.
{{/if}}

{{#if isWinter}}
For Winter:
1. Infer how winter conditions (cold, dry air, low immunity) might evolve symptoms.
2. Generate a 3-step "Symptom Progression Awareness" timeline: Current Stage, If Unmanaged, When to Seek Care.
{{/if}}

{{#if isRainy}}
For Rainy Season:
1. Infer likely exposure pathways (e.g., Stagnant Water, Contaminated Food, Mosquitoes, Humidity).
2. Generate "Exposure Pathways" linking symptoms to environmental risks.
3. Provide a confidence score and a rainy-specific disclaimer.
{{/if}}

Standard Analysis:
1. Explain how symptoms relate to environmental factors of {{{season}}}.
2. List potential seasonal concerns and wellness actions.
3. Determine urgency (low, medium, high).
4. ALWAYS include the standard disclaimer.

Symptoms: {{{symptoms}}}
Season: {{{season}}}

Crucially, do NOT diagnose. Use non-diagnostic language.`,
});

const analyzeSymptomsFlow = ai.defineFlow(
  {
    name: 'analyzeSymptomsFlow',
    inputSchema: AnalyzeSymptomsInputSchema,
    outputSchema: AnalyzeSymptomsOutputSchema,
  },
  async input => {
    const {output} = await prompt({
      ...input,
      isSummer: input.season === 'Summer',
      isWinter: input.season === 'Winter',
      isRainy: input.season === 'Rainy' || input.season === 'rainy'
    });
    return output!;
  }
);
