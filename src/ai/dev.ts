import { config } from 'dotenv';
config();

import '@/ai/flows/predict-student-performance.ts';
import '@/ai/flows/personalize-learning-recommendations.ts';
import '@/ai/flows/generate-lecture-plan.ts';
import '@/ai/flows/student-tutor-flow.ts';
