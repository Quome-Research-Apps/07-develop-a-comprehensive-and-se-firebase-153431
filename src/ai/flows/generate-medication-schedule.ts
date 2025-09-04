'use server';

/**
 * @fileOverview Generates a medication schedule based on a user-provided description.
 *
 * - generateMedicationSchedule - A function that generates the medication schedule.
 * - GenerateMedicationScheduleInput - The input type for the generateMedicationSchedule function.
 * - GenerateMedicationScheduleOutput - The return type for the generateMedicationSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMedicationScheduleInputSchema = z.object({
  medicationDescription: z
    .string()
    .describe(
      'A detailed description of the medications, including names, dosages, frequency, and timing.'
    ),
});
export type GenerateMedicationScheduleInput = z.infer<
  typeof GenerateMedicationScheduleInputSchema
>;

const GenerateMedicationScheduleOutputSchema = z.object({
  schedule: z
    .string()
    .describe(
      'A well-formatted medication schedule, including medication names, dosages, frequency, and timing.'
    ),
});
export type GenerateMedicationScheduleOutput = z.infer<
  typeof GenerateMedicationScheduleOutputSchema
>;

export async function generateMedicationSchedule(
  input: GenerateMedicationScheduleInput
): Promise<GenerateMedicationScheduleOutput> {
  return generateMedicationScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMedicationSchedulePrompt',
  input: {schema: GenerateMedicationScheduleInputSchema},
  output: {schema: GenerateMedicationScheduleOutputSchema},
  prompt: `You are a helpful AI assistant specializing in creating medication schedules.

  Based on the following medication description, generate a clear and concise medication schedule.

  Medication Description: {{{medicationDescription}}}
  \n  Ensure the schedule includes medication names, dosages, frequency, and timing.
  The schedule should be well formatted and easy to read.
  `,
});

const generateMedicationScheduleFlow = ai.defineFlow(
  {
    name: 'generateMedicationScheduleFlow',
    inputSchema: GenerateMedicationScheduleInputSchema,
    outputSchema: GenerateMedicationScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
