'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a lecture plan based on a topic and duration.
 *
 * @module generate-lecture-plan
 * @interface GenerateLecturePlanInput - The input type for the generateLecturePlan function.
 * @interface GenerateLecturePlanOutput - The output type for the generateLecturePlan function.
 * @function generateLecturePlan - A function that takes GenerateLecturePlanInput and returns a promise of GenerateLecturePlanOutput.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLecturePlanInputSchema = z.object({
  topic: z.string().describe('The topic of the lecture.'),
  duration: z.number().describe('The duration of the lecture in minutes.'),
  classLevel: z.string().describe('The class level for the lecture (e.g., "10th Grade").'),
});
export type GenerateLecturePlanInput = z.infer<typeof GenerateLecturePlanInputSchema>;

const GenerateLecturePlanOutputSchema = z.object({
  title: z.string().describe('A suitable title for the lecture.'),
  summary: z.string().describe('A brief summary of the lecture content.'),
  outline: z.array(z.string()).describe('A point-by-point outline of the topics to be covered.'),
});
export type GenerateLecturePlanOutput = z.infer<typeof GenerateLecturePlanOutputSchema>;


export async function generateLecturePlan(input: GenerateLecturePlanInput): Promise<GenerateLecturePlanOutput> {
  return generateLecturePlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLecturePlanPrompt',
  input: {schema: GenerateLecturePlanInputSchema},
  output: {schema: GenerateLecturePlanOutputSchema},
  prompt: `You are an expert curriculum designer for a school. Your task is to create a structured lecture plan.
Given the topic, duration, and class level, generate a concise and effective lecture plan.

Topic: {{{topic}}}
Duration: {{{duration}}} minutes
Class Level: {{{classLevel}}}

Generate a suitable title, a brief summary, and a point-by-point outline for the lecture. The outline should be broken down into logical sections that can be covered within the given duration.
`,
});

const generateLecturePlanFlow = ai.defineFlow(
  {
    name: 'generateLecturePlanFlow',
    inputSchema: GenerateLecturePlanInputSchema,
    outputSchema: GenerateLecturePlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
