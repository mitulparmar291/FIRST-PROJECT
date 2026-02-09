'use client';

import { useState } from 'react';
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
      <div className="space-y-6">
          <div className="space-y-4 h-96 overflow-y-auto p-4 border rounded-md">
            {isLoading && !answer && !error ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Loader className="w-12 h-12 mb-4 animate-spin" />
                    <h3 className="text-lg font-semibold">AI is thinking...</h3>
                </div>
            ) : error ? (
                 <div className="flex flex-col items-center justify-center h-full text-center text-destructive">
                    <h3 className="text-lg font-semibold">Error</h3>
                    <p>{error}</p>
                </div>
            ) : answer ? (
                <div className="text-sm prose prose-sm max-w-full">
                    <p className="font-semibold text-primary">AI Tutor:</p>
                    <p>{answer}</p>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Sparkles className="w-12 h-12 mb-4" />
                    <h3 className="text-lg font-semibold">Ask the AI Tutor</h3>
                    <p className="text-sm">Get instant answers to your questions.</p>
                </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="flex items-start gap-4">
            <Textarea
              placeholder="Type your question here..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={1}
              disabled={isLoading}
              className="flex-1"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  const form = e.target as HTMLTextAreaElement;
                  form.form?.requestSubmit();
                }
              }}
            />
            <Button type="submit" disabled={isLoading || !question.trim()}>
              {isLoading ? (
                <Loader className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                'Ask'
              )}
            </Button>
          </form>
      </div>
  );
}
