'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized learning recommendations to students.
 *
 * The flow takes a student's current understanding, goals, and learning history as input, and
 * returns a list of personalized learning recommendations, including relevant resources and study materials.
 *
 * @module personalize-learning-recommendations
 * @interface PersonalizeLearningRecommendationsInput - The input type for the personalizeLearningRecommendations function.
 * @interface PersonalizeLearningRecommendationsOutput - The output type for the personalizeLearningRecommendations function.
 * @function personalizeLearningRecommendations - A function that takes PersonalizeLearningRecommendationsInput and returns a promise of PersonalizeLearningRecommendationsOutput.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeLearningRecommendationsInputSchema = z.object({
  studentId: z.string().describe('The unique identifier of the student.'),
  currentUnderstanding: z.string().describe('The student\'s current understanding of the subject.'),
  goals: z.string().describe('The student\'s learning goals.'),
  learningHistory: z.string().describe('A summary of the student\'s learning history, including completed courses and grades.'),
});
export type PersonalizeLearningRecommendationsInput = z.infer<typeof PersonalizeLearningRecommendationsInputSchema>;

const PersonalizeLearningRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('A list of personalized learning recommendations, including relevant resources and study materials.'),
});
export type PersonalizeLearningRecommendationsOutput = z.infer<typeof PersonalizeLearningRecommendationsOutputSchema>;


export async function personalizeLearningRecommendations(input: PersonalizeLearningRecommendationsInput): Promise<PersonalizeLearningRecommendationsOutput> {
  return personalizeLearningRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeLearningRecommendationsPrompt',
  input: {schema: PersonalizeLearningRecommendationsInputSchema},
  output: {schema: PersonalizeLearningRecommendationsOutputSchema},
  prompt: `You are an AI learning assistant. Provide personalized learning recommendations for the student based on their current understanding, goals, and learning history.

Student ID: {{{studentId}}}
Current Understanding: {{{currentUnderstanding}}}
Goals: {{{goals}}}
Learning History: {{{learningHistory}}}

Recommendations:`, // Changed the prompt here
});

const personalizeLearningRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizeLearningRecommendationsFlow',
    inputSchema: PersonalizeLearningRecommendationsInputSchema,
    outputSchema: PersonalizeLearningRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
