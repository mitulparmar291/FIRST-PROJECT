'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Sparkles } from 'lucide-react';
import { askAiTutor } from '@/ai/flows/student-tutor-flow';

export function AITutor() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setAnswer('');
    setError(null);

    try {
      const result = await askAiTutor({ question });
      setAnswer(result.answer);
    } catch (err) {
      setError('Sorry, I am having trouble connecting. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          AI Tutor
        </CardTitle>
        <CardDescription>Have a question? Ask me anything about your subjects!</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4 min-h-[220px]">
          <Textarea
            placeholder="Type your question here... for example, 'What is photosynthesis?'"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={3}
            disabled={isLoading}
          />
          {answer && (
            <div className="p-4 bg-muted/50 rounded-lg text-sm prose-sm max-w-full">
                {answer}
            </div>
          )}
           {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading || !question.trim()} className="w-full">
            {isLoading ? (
              <Loader className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              'Ask Question'
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
