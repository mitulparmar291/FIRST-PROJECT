'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader, Wand2, Lightbulb } from 'lucide-react';
import { predictStudentPerformance } from '@/ai/flows/predict-student-performance';
import type { PredictStudentPerformanceOutput } from '@/ai/flows/predict-student-performance';
import type { Student } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


export function PerformancePrediction({ student }: { student: Student }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictStudentPerformanceOutput | null>(null);

  const handlePredict = async () => {
    setIsLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const historicalData = JSON.stringify(student.grades.filter(g => new Date(g.date) < new Date('2024-01-01')));
      const currentProgress = JSON.stringify(student.grades.filter(g => new Date(g.date) >= new Date('2024-01-01')));
      
      const result = await predictStudentPerformance({
        studentId: student.id,
        historicalData,
        currentProgress,
      });
      setPrediction(result);
    } catch (e) {
      setError('Failed to get prediction. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Performance Prediction</CardTitle>
        <CardDescription>Predict future academic performance based on current data.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && <p className="text-destructive">{error}</p>}
        {prediction ? (
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Predicted Final Grade</p>
              <p className="text-5xl font-bold text-primary">{prediction.predictedGrade}</p>
            </div>
             <div>
                <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Confidence</span>
                    <span className="text-sm font-medium text-muted-foreground">{(prediction.probability * 100).toFixed(0)}%</span>
                </div>
                <Progress value={prediction.probability * 100} />
            </div>
             <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>AI Recommendations</AlertTitle>
                <AlertDescription>{prediction.recommendations}</AlertDescription>
            </Alert>
          </div>
        ) : (
            <div className="flex items-center justify-center h-40 text-muted-foreground">
                <p>Click the button to generate a prediction.</p>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handlePredict} disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              {prediction ? 'Regenerate Prediction' : 'Generate Prediction'}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
