'use server';
/**
 * @fileOverview An AI flow for providing educational information about symptoms related to seasonal changes.
 *
 * - analyzeSymptoms - A function that analyzes user symptoms in the context of a season.
 * - analyzeSummerSymptoms - A specialized version for the summer season including exposure windows.
 * - analyzeWinterSymptoms - A specialized version for the winter season including symptom progression.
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

const AnalyzeSymptomsInputSchema = z.object({
  symptoms: z.string().describe('The symptoms described by the user.'),
  season: z.string().describe('The current season (e.g., Summer, Rainy, Winter).'),
  isSummer: z.boolean().optional().describe('Flag to indicate if the season is summer for template logic.'),
  isWinter: z.boolean().optional().describe('Flag to indicate if the season is winter for template logic.'),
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
  confidence: z.number().min(0).max(100).optional().describe('AI confidence percentage in the analysis.'),
  safetyDisclaimer: z.string().optional().describe('Specific safety disclaimer for the seasonal analysis.'),
});
export type AnalyzeSymptomsOutput = z.infer<typeof AnalyzeSymptomsOutputSchema>;

export async function analyzeSymptoms(
  input: AnalyzeSymptomsInput
): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow(input);
}

/**
 * Specialized wrapper for Summer page logic.
 */
export async function analyzeSummerSymptoms(symptoms: string): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow({ symptoms, season: 'Summer' });
}

/**
 * Specialized wrapper for Winter page logic.
 */
export async function analyzeWinterSymptoms(symptoms: string): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow({ symptoms, season: 'Winter' });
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
3. For each slot, assign a status (Safe, Caution, Avoid) and provide a 1-2 line explanation.
4. If symptoms include dizziness, nausea, or high thirst, be extra cautious with Midday and Late Morning slots.
5. Provide a confidence score (0-100) and a specific safety disclaimer.
{{/if}}

{{#if isWinter}}
For Winter:
1. Infer how winter conditions (cold, dry air, low immunity) might evolve the user's reported symptoms.
2. Generate a 3-step "Symptom Progression Awareness" timeline:
   - "Current Stage": Briefly describe their present state based on input.
   - "If Unmanaged": Explain how cold exposure may worsen things in the next few days.
   - "When to Seek Care": Detail specific escalation signs requiring medical help.
3. Provide a confidence score (0-100) and a winter-specific safety disclaimer.
{{/if}}

Standard Analysis:
1. Explain how symptoms might relate to environmental factors of {{{season}}}.
2. List potential common seasonal issues.
3. Suggest general wellness actions.
4. Determine urgency (low, medium, high).
5. ALWAYS include the standard disclaimer: "This information is for educational purposes and is not a medical diagnosis."

Symptoms: {{{symptoms}}}
Season: {{{season}}}

Crucially, do NOT diagnose. Use non-diagnostic language. Do NOT show temperatures.`,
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
      isWinter: input.season === 'Winter'
    });
    return output!;
  }
);
