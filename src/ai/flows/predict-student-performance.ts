'use server';

/**
 * @fileOverview This file defines a Genkit flow to predict student performance based on historical data and current progress.
 *
 * The flow takes student data as input and returns a prediction of their performance, along with recommendations for support.
 *
 * @module src/ai/flows/predict-student-performance
 *
 * @exported predictStudentPerformance - An async function to initiate the student performance prediction flow.
 * @exported PredictStudentPerformanceInput - The TypeScript interface for the input schema of the prediction flow.
 * @exported PredictStudentPerformanceOutput - The TypeScript interface for the output schema of the prediction flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the predictStudentPerformance flow
const PredictStudentPerformanceInputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  historicalData: z.string().describe('A JSON string containing the student historical performance data, including grades, attendance, and scores.'),
  currentProgress: z.string().describe('A JSON string containing the student current progress data, including recent grades, assignment submissions, and participation.'),
});
export type PredictStudentPerformanceInput = z.infer<typeof PredictStudentPerformanceInputSchema>;

// Define the output schema for the predictStudentPerformance flow
const PredictStudentPerformanceOutputSchema = z.object({
  predictedGrade: z.string().describe('The predicted final grade for the student.'),
  probability: z.number().describe('The probability of the student achieving the predicted grade (0-1).'),
  recommendations: z.string().describe('Personalized recommendations for the student to improve their performance.'),
});
export type PredictStudentPerformanceOutput = z.infer<typeof PredictStudentPerformanceOutputSchema>;

/**
 * Predicts student performance based on historical data and current progress.
 * @param input - The input data for the prediction.
 * @returns The predicted performance and recommendations.
 */
export async function predictStudentPerformance(input: PredictStudentPerformanceInput): Promise<PredictStudentPerformanceOutput> {
  return predictStudentPerformanceFlow(input);
}

// Define the prompt for predicting student performance
const predictStudentPerformancePrompt = ai.definePrompt({
  name: 'predictStudentPerformancePrompt',
  input: {schema: PredictStudentPerformanceInputSchema},
  output: {schema: PredictStudentPerformanceOutputSchema},
  prompt: `You are an AI-powered educational assistant that specializes in predicting student performance.

  Based on the student's historical data and current progress, predict their final grade and provide personalized recommendations to improve their performance.

  Historical Data: {{{historicalData}}}
  Current Progress: {{{currentProgress}}}

  Consider all available data and provide the most accurate prediction possible. Also estimate the probability of the student achieving the predicted grade.
  Make sure the output conforms to the output schema.
  If the historical data or current progress data is insufficient, make reasonable assumptions and provide a prediction based on available information.
  If the student has no grades, or no historical data, assume their grade will be "C".
  `,
});

// Define the Genkit flow for predicting student performance
const predictStudentPerformanceFlow = ai.defineFlow(
  {
    name: 'predictStudentPerformanceFlow',
    inputSchema: PredictStudentPerformanceInputSchema,
    outputSchema: PredictStudentPerformanceOutputSchema,
  },
  async input => {
    const {output} = await predictStudentPerformancePrompt(input);
    return output!;
  }
);
