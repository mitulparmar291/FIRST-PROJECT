'use client';

import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, MessageSquare, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AITutor } from './components/ai-tutor';

// Define Message type
type Message = {
    sender: string;
    avatarId?: string;
    avatarFallback: string;
    message: string;
    timestamp: string;
    isTeacher: boolean;
};

// Mock Data
const classMessages: Record<string, Message[]> = {
  'Class 10A': [
    {
      sender: 'Alex Johnson',
      avatarId: 'student1',
      avatarFallback: 'AJ',
      message: 'Sir, can you please explain the Pythagorean Theorem again? I am a bit confused about the hypotenuse.',
      timestamp: '10:30 AM',
      isTeacher: false,
    },
    {
      sender: 'Mr. Carter',
      avatarId: 'teacher2',
      avatarFallback: 'SC',
      message: "Certainly, Alex. The hypotenuse is the longest side of a right-angled triangle, the side opposite the right angle. The theorem states that the square of the hypotenuse (c) is equal to the sum of the squares of the other two sides (a and b). So, a² + b² = c².",
      timestamp: '10:35 AM',
      isTeacher: true,
    },
    {
      sender: 'Maria Garcia',
      avatarId: 'student2',
      avatarFallback: 'MG',
      message: 'So if a=3 and b=4, then c would be 5, right?',
      timestamp: '10:38 AM',
      isTeacher: false,
    },
    {
      sender: 'Mr. Carter',
      avatarId: 'teacher2',
      avatarFallback: 'SC',
      message: 'Exactly, Maria! 3² + 4² = 9 + 16 = 25, and the square root of 25 is 5. Great job!',
      timestamp: '10:40 AM',
      isTeacher: true,
    },
  ],
  'Class 9B': [
    {
      sender: 'David Smith',
      avatarId: 'student3',
      avatarFallback: 'DS',
      message: 'What was the main cause of World War I?',
      timestamp: 'Yesterday',
      isTeacher: false,
    },
    {
      sender: 'Ms. Vance',
      avatarId: 'teacher3',
      avatarFallback: 'EV',
      message: 'A great question, David. While the assassination of Archduke Franz Ferdinand was the trigger, the main causes are more complex and can be remembered with the acronym M.A.I.N: Militarism, Alliances, Imperialism, and Nationalism. We will discuss this in detail in our next class.',
      timestamp: 'Yesterday',
      isTeacher: true,
    },
  ],
  'Class 11C': [],
  'Class 12A': [],
  'Class 9A': [],
};

const classNames = Object.keys(classMessages);

export default function MessagesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Class Messaging</h1>
                <p className="text-muted-foreground">
                    Ask questions and get answers from your teachers, or get instant help from the AI Tutor.
                </p>
            </div>
            <Card>
                <Tabs defaultValue={classNames[0]} className="w-full">
                    <CardHeader>
                        <TabsList className="flex flex-wrap h-auto">
                            {classNames.map(className => (
                                <TabsTrigger key={className} value={className}>
                                    {className}
                                </TabsTrigger>
                            ))}
                            <TabsTrigger value="ai-tutor">
                                <Sparkles className="mr-2 h-4 w-4" />
                                AI Tutor
                            </TabsTrigger>
                        </TabsList>
                    </CardHeader>
                    <CardContent>
                        {classNames.map(className => (
                            <TabsContent key={className} value={className}>
                                <div className="space-y-6">
                                    <div className="space-y-4 h-96 overflow-y-auto p-4 border rounded-md">
                                        {classMessages[className] && classMessages[className].length > 0 ? (
                                            classMessages[className].map((msg, index) => {
                                                const avatar = PlaceHolderImages.find(p => p.id === msg.avatarId);
                                                const align = msg.isTeacher ? 'start' : 'end';
                                                
                                                return (
                                                    <div key={index} className={`flex items-end gap-2 ${align === 'end' ? 'justify-end' : ''}`}>
                                                        {align === 'start' && (
                                                            <Avatar>
                                                                {avatar && <AvatarImage src={avatar.imageUrl} alt={msg.sender} />}
                                                                <AvatarFallback>{msg.avatarFallback}</AvatarFallback>
                                                            </Avatar>
                                                        )}
                                                        <div className={`rounded-lg p-3 max-w-sm lg:max-w-md ${align === 'end' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                                            <p className="text-sm font-semibold">{msg.sender}</p>
                                                            <p className="text-sm mt-1">{msg.message}</p>
                                                            <p className={`text-xs mt-2 text-right ${align === 'end' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.timestamp}</p>
                                                        </div>
                                                        {align === 'end' && (
                                                            <Avatar>
                                                                {avatar && <AvatarImage src={avatar.imageUrl} alt={msg.sender} />}
                                                                <AvatarFallback>{msg.avatarFallback}</AvatarFallback>
                                                            </Avatar>
                                                        )}
                                                    </div>
                                                );
                                            })
                                        ) : (
                                            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                                                <MessageSquare className="w-12 h-12 mb-4" />
                                                <h3 className="text-lg font-semibold">No messages yet</h3>
                                                <p className="text-sm">Be the first to ask a question in {className}!</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Textarea placeholder="Type your message here..." className="flex-1" />
                                        <Button>
                                            <Send className="mr-2 h-4 w-4" /> Send
                                        </Button>
                                    </div>
                                </div>
                            </TabsContent>
                        ))}
                         <TabsContent value="ai-tutor">
                            <AITutor />
                        </TabsContent>
                    </CardContent>
                </Tabs>
            </Card>
        </div>
    );
}
