'use server';
/**
 * @fileOverview This file defines a Genkit flow for an AI Tutor.
 *
 * The flow takes a student's question as input and returns a helpful answer.
 *
 * @module student-tutor-flow
 * @interface AskAiTutorInput - The input type for the askAiTutor function.
 * @interface AskAiTutorOutput - The output type for the askAiTutor function.
 * @function askAiTutor - A function that takes AskAiTutorInput and returns a promise of AskAiTutorOutput.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskAiTutorInputSchema = z.object({
  question: z.string().describe("The student's question."),
});
export type AskAiTutorInput = z.infer<typeof AskAiTutorInputSchema>;

const AskAiTutorOutputSchema = z.object({
  answer: z.string().describe("The AI tutor's answer to the question."),
});
export type AskAiTutorOutput = z.infer<typeof AskAiTutorOutputSchema>;

export async function askAiTutor(input: AskAiTutorInput): Promise<AskAiTutorOutput> {
  return studentTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentTutorPrompt',
  input: {schema: AskAiTutorInputSchema},
  output: {schema: AskAiTutorOutputSchema},
  prompt: `You are an expert AI Tutor for a student. Your goal is to explain concepts clearly, concisely, and in an encouraging tone.
  A student has asked the following question. Provide a helpful answer.

  Question: {{{question}}}

  Answer:`,
});

const studentTutorFlow = ai.defineFlow(
  {
    name: 'studentTutorFlow',
    inputSchema: AskAiTutorInputSchema,
    outputSchema: AskAiTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
