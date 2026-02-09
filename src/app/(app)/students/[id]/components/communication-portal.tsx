import type { Student } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const messages = [
  {
    sender: 'Teacher',
    initials: 'T',
    message: 'Hi, just wanted to check in on the science project. Let me know if you need any help.',
    timestamp: '2 days ago',
    align: 'start',
  },
  {
    sender: 'You',
    initials: 'You',
    message: "Thanks! I'm making good progress. I might have a few questions tomorrow.",
    timestamp: '2 days ago',
    align: 'end',
  },
  {
    sender: 'Parent',
    initials: 'P',
    message: 'We received the progress report. Great job on the Math test!',
    timestamp: '1 day ago',
    align: 'start',
  },
];


export function CommunicationPortal({ student }: { student: Student }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Communication Portal</CardTitle>
        <CardDescription>Send messages to the student, parents, and teachers.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 h-96 overflow-y-auto p-4 border rounded-md">
            {messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.align === 'end' ? 'justify-end' : ''}`}>
                    {msg.align === 'start' && (
                        <Avatar>
                            <AvatarFallback>{msg.initials}</AvatarFallback>
                        </Avatar>
                    )}
                    <div className={`rounded-lg p-3 max-w-xs lg:max-w-md ${msg.align === 'end' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <p className="text-sm">{msg.message}</p>
                        <p className={`text-xs mt-1 ${msg.align === 'end' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.timestamp}</p>
                    </div>
                     {msg.align === 'end' && (
                        <Avatar>
                            <AvatarFallback>{msg.initials}</AvatarFallback>
                        </Avatar>
                    )}
                </div>
            ))}
        </div>
        <div className="flex items-start gap-4">
            <Textarea placeholder="Type your message here..." className="flex-1" />
            <Button>
                <Send className="mr-2 h-4 w-4" /> Send
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
