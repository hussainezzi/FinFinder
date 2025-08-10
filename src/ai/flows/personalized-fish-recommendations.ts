'use server';
/**
 * @fileOverview A personalized fish recommendation AI agent.
 *
 * - personalizedFishRecommendations - A function that handles the fish recommendation process.
 * - PersonalizedFishRecommendationsInput - The input type for the personalizedFishRecommendations function.
 * - PersonalizedFishRecommendationsOutput - The return type for the personalizedFishRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFishRecommendationsInputSchema = z.object({
  tastePreferences: z
    .string()
    .describe('The user taste preferences e.g., mild, strong, oily, etc.'),
  cookingStyle: z.string().describe('The user preferred cooking style e.g., grilling, frying, baking, etc.'),
});
export type PersonalizedFishRecommendationsInput = z.infer<typeof PersonalizedFishRecommendationsInputSchema>;

const PersonalizedFishRecommendationsOutputSchema = z.object({
  fishName: z.string().describe('The name of the recommended fish.'),
  flavorProfile: z.string().describe('The flavor profile of the recommended fish.'),
  suitableCookingMethods: z.string().describe('Suitable cooking methods for the recommended fish.'),
  description: z.string().describe('A short description of the recommended fish.'),
});
export type PersonalizedFishRecommendationsOutput = z.infer<typeof PersonalizedFishRecommendationsOutputSchema>;

export async function personalizedFishRecommendations(input: PersonalizedFishRecommendationsInput): Promise<PersonalizedFishRecommendationsOutput> {
  return personalizedFishRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFishRecommendationsPrompt',
  input: {schema: PersonalizedFishRecommendationsInputSchema},
  output: {schema: PersonalizedFishRecommendationsOutputSchema},
  prompt: `You are an expert fishmonger specializing in recommending fish based on user preferences.

You will use the user's taste preferences and cooking style to recommend a fish that they might enjoy.

Taste Preferences: {{{tastePreferences}}}
Cooking Style: {{{cookingStyle}}}

Consider factors like flavor profiles and suitable cooking methods.

Return a single fish recommendation.`,
});

const personalizedFishRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedFishRecommendationsFlow',
    inputSchema: PersonalizedFishRecommendationsInputSchema,
    outputSchema: PersonalizedFishRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
