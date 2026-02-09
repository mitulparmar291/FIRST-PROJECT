'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader, Wand2, CheckCircle } from 'lucide-react';
import { personalizeLearningRecommendations } from '@/ai/flows/personalize-learning-recommendations';
import type { PersonalizeLearningRecommendationsOutput } from '@/ai/flows/personalize-learning-recommendations';
import type { Student } from '@/lib/types';

export function LearningRecommendations({ student }: { student: Student }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<PersonalizeLearningRecommendationsOutput | null>(null);

  const handleRecommend = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    try {
      const learningHistory = JSON.stringify(student.grades);
      const result = await personalizeLearningRecommendations({
        studentId: student.id,
        currentUnderstanding: student.currentUnderstanding,
        goals: student.learningGoals,
        learningHistory,
      });
      setRecommendations(result);
    } catch (e) {
      setError('Failed to get recommendations. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Learning Recommendations</CardTitle>
        <CardDescription>Personalized suggestions to help the student succeed.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && <p className="text-destructive">{error}</p>}
        {recommendations ? (
          <ul className="space-y-3">
            {recommendations.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        ) : (
             <div className="flex items-center justify-center h-40 text-muted-foreground">
                <p>Click the button to get recommendations.</p>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleRecommend} disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              {recommendations ? 'Regenerate Recommendations' : 'Get Recommendations'}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
