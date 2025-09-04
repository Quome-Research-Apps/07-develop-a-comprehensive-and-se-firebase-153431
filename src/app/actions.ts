'use server';

import { generateMedicationSchedule } from '@/ai/flows/generate-medication-schedule';
import { z } from 'zod';

const GenerateMedicationScheduleInputSchema = z.object({
  medicationDescription: z
    .string()
    .min(10, { message: 'Please provide a more detailed description.' })
    .max(500, { message: 'Description is too long.' }),
});

export async function generateScheduleAction(values: { medicationDescription: string }) {
  const validatedFields = GenerateMedicationScheduleInputSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors.medicationDescription?.[0] || 'Invalid input.' };
  }

  try {
    const result = await generateMedicationSchedule(validatedFields.data);
    if (!result.schedule) {
       return { error: 'The AI could not generate a schedule from the description. Please try again with more details.' };
    }
    return { data: result.schedule };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
