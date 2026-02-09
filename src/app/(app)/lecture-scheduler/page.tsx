'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader, Wand2, BookOpen, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateLecturePlan } from '@/ai/flows/generate-lecture-plan';
import type { GenerateLecturePlanOutput } from '@/ai/flows/generate-lecture-plan';
import { Separator } from '@/components/ui/separator';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const aiFormSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters.'),
  duration: z.coerce.number().min(5, 'Duration must be at least 5 minutes.'),
  classLevel: z.string().min(2, 'Class level is required.'),
});

type AiFormValues = z.infer<typeof aiFormSchema>;

const masterTimetable: any[] = [
    { time: "07:05 - 07:30", isBreak: true, breakText: "Prayer" },
    {
        time: "07:30 - 08:30",
        monday: [
            { subject: "Math", teacher: "Mr. Carter", classNo: "10A" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "9B" },
            { subject: "English", teacher: "Mr. Lee", classNo: "11C" },
            { subject: "History", teacher: "Ms. Vance", classNo: "12A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "9A" }
        ],
        tuesday: [
            { subject: "Math", teacher: "Mr. Carter", classNo: "11A" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "10A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "12B" },
            { subject: "History", teacher: "Ms. Vance", classNo: "9B" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "11C" }
        ],
        wednesday: [
            { subject: "Math", teacher: "Mr. Carter", classNo: "9B" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "11A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "10A" },
            { subject: "Geography", teacher: "Ms. Vance", classNo: "11C" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "12A" }
        ],
        thursday: [
            { subject: "Math", teacher: "Mr. Carter", classNo: "12A" },
            { subject: "Physics", teacher: "Dr. Reed", classNo: "12B" },
            { subject: "English", teacher: "Mr. Lee", classNo: "9A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "10A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "9B" }
        ],
        friday: [
            { subject: "Math", teacher: "Mr. Carter", classNo: "11C" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "9A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "11A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "12B" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "10A" }
        ]
    },
    {
        time: "08:30 - 09:30",
        monday: [
            { subject: "History", teacher: "Ms. Vance", classNo: "10A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "9B" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "11C" },
            { subject: "English", teacher: "Mr. Lee", classNo: "12A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "12B" }
        ],
        tuesday: [
            { subject: "History", teacher: "Ms. Vance", classNo: "11A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "10A" },
            { subject: "Physics", teacher: "Dr. Reed", classNo: "12B" },
            { subject: "English", teacher: "Mr. Lee", classNo: "9B" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "9A" }
        ],
        wednesday: [
            { subject: "Geography", teacher: "Ms. Vance", classNo: "9A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "11A" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "10A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "12A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "12B" }
        ],
        thursday: [
            { subject: "Science", teacher: "Dr. Reed", classNo: "9B" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "11C" },
            { subject: "Creative Writing", teacher: "Mr. Lee", classNo: "11A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "12A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "10A" }
        ],
        friday: [
            { subject: "English", teacher: "Mr. Lee", classNo: "11C" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "9A" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "12B" },
            { subject: "History", teacher: "Ms. Vance", classNo: "11A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "9B" }
        ]
    },
    { time: "09:30 - 10:00", isBreak: true, breakText: "Lunch Break" },
    {
        time: "10:00 - 11:00",
        monday: [
            { subject: "Science", teacher: "Dr. Reed", classNo: "10A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "9B" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "11C" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "12A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "9A" }
        ],
        tuesday: [
            { subject: "Science", teacher: "Dr. Reed", classNo: "11A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "10A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "12B" },
            { subject: "Geography", teacher: "Ms. Vance", classNo: "9B" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "11C" }
        ],
        wednesday: [
            { subject: "Math", teacher: "Mr. Carter", classNo: "12A" },
            { subject: "Physics", teacher: "Dr. Reed", classNo: "11A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "9B" },
            { subject: "History", teacher: "Ms. Vance", classNo: "10A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "11C" }
        ],
        thursday: [
            { subject: "Creative Writing", teacher: "Mr. Lee", classNo: "12B" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "9A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "11A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "11C" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "10A" }
        ],
        friday: [
            { subject: "History", teacher: "Ms. Vance", classNo: "12A" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "10A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "12B" },
            { subject: "English", teacher: "Mr. Lee", classNo: "9A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "11A" }
        ]
    },
    {
        time: "11:00 - 12:00",
        monday: [
            { subject: "English", teacher: "Mr. Lee", classNo: "10A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "9B" },
            { subject: "Physics", teacher: "Dr. Reed", classNo: "11C" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "12A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "9A" }
        ],
        tuesday: [
            { subject: "Physics", teacher: "Dr. Reed", classNo: "11A" },
            { subject: "Geography", teacher: "Ms. Vance", classNo: "10A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "12B" },
            { subject: "English", teacher: "Mr. Lee", classNo: "11C" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "12A" }
        ],
        wednesday: [
            { subject: "Science", teacher: "Dr. Reed", classNo: "9B" },
            { subject: "English", teacher: "Mr. Lee", classNo: "11A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "12B" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "10A" },
            { subject: "Art History", teacher: "Mrs. Chen", classNo: "All" }
        ],
        thursday: [
            { subject: "Geography", teacher: "Ms. Vance", classNo: "9A" },
            { subject: "Chemistry", teacher: "Dr. Reed", classNo: "11A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "12A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "9B" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "12B" }
        ],
        friday: [
            { subject: "Math", teacher: "Mr. Carter", classNo: "10A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "12B" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "11C" },
            { subject: "History", teacher: "Ms. Vance", classNo: "9A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "11A" }
        ]
    },
    {
        time: "12:00 - 01:00",
        monday: [
            { subject: "Creative Writing", teacher: "Mr. Lee", classNo: "12B" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "12A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "11A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "11C" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "10A" }
        ],
        tuesday: [
            { subject: "History", teacher: "Ms. Vance", classNo: "12A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "11A" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "9B" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "11C" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "10A" }
        ],
        wednesday: [
            { subject: "Physics", teacher: "Dr. Reed", classNo: "11A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "10A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "12B" },
            { subject: "English", teacher: "Mr. Lee", classNo: "9A" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "11C" }
        ],
        thursday: [
            { subject: "English", teacher: "Mr. Lee", classNo: "11C" },
            { subject: "Science", teacher: "Dr. Reed", classNo: "10A" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "12A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "9B" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "9A" }
        ],
        friday: [
            { subject: "Science", teacher: "Dr. Reed", classNo: "9B" },
            { subject: "Math", teacher: "Mr. Carter", classNo: "12A" },
            { subject: "English", teacher: "Mr. Lee", classNo: "10A" },
            { subject: "History", teacher: "Ms. Vance", classNo: "11C" },
            { subject: "Art", teacher: "Mrs. Chen", classNo: "12B" }
        ]
    }
];

const days = ["monday", "tuesday", "wednesday", "thursday", "friday"];
const allClasses = ["10A", "9B", "11C", "12A", "11A", "12B", "9A"];

const classTimetables = allClasses.reduce((acc, className) => {
    const timetable = masterTimetable.map(slot => {
        if (slot.isBreak) {
            return slot;
        }
        const newSlot: any = { time: slot.time };
        days.forEach(day => {
            const lectures = slot[day as keyof typeof slot];
            if (Array.isArray(lectures)) {
                let lecture = lectures.find(l => l.classNo === className);
                if (!lecture) {
                    lecture = lectures.find(l => l.classNo === 'All');
                }
                if (lecture) {
                    newSlot[day] = { subject: lecture.subject, teacher: lecture.teacher };
                }
            }
        });
        return newSlot;
    });
    acc[`Class ${className}`] = timetable;
    return acc;
}, {} as Record<string, any[]>);

const timetableClasses = Object.keys(classTimetables);


export default function LectureSchedulerPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lecturePlan, setLecturePlan] = useState<GenerateLecturePlanOutput | null>(null);

  const form = useForm<AiFormValues>({
    resolver: zodResolver(aiFormSchema),
    defaultValues: {
      topic: '',
      duration: 45,
      classLevel: '10th Grade',
    },
  });

  async function onSubmit(data: AiFormValues) {
    setIsLoading(true);
    setError(null);
    setLecturePlan(null);
    try {
      const result = await generateLecturePlan(data);
      setLecturePlan(result);
    } catch (e) {
      setError('Failed to generate lecture plan. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSchedule() {
    toast({
      title: 'Lecture Scheduled!',
      description: `"${lecturePlan?.title}" has been added to the calendar.`,
    });
    setLecturePlan(null);
    form.reset();
  }

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Lecture Scheduler & Timetable</h1>
        <p className="text-muted-foreground">
          Plan lectures and view the weekly timetable.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Lecture Planner</CardTitle>
          <CardDescription>Generate a structured lecture plan using AI.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel>Lecture Topic</FormLabel>
                      <FormControl>
                          <Input placeholder="e.g., Pythagorean Theorem" {...field} />
                      </FormControl>
                      <FormMessage />
                      </FormItem>
                  )}
                  />
                  <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel>Duration (minutes)</FormLabel>
                      <FormControl>
                          <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                      </FormItem>
                  )}
                  />
                  <FormField
                  control={form.control}
                  name="classLevel"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel>Class Level</FormLabel>
                      <FormControl>
                          <Input placeholder="e.g., 10th Grade" {...field} />
                      </FormControl>
                      <FormMessage />
                      </FormItem>
                  )}
                  />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Plan
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      {error && <p className="text-destructive text-center">{error}</p>}

      {lecturePlan && (
        <Card className="animate-in fade-in-50">
            <CardHeader>
                <CardTitle>{lecturePlan.title}</CardTitle>
                <CardDescription>{lecturePlan.summary}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Separator />
                <h3 className="font-semibold flex items-center"><BookOpen className="mr-2 h-5 w-5 text-primary" /> Lecture Outline</h3>
                 <ul className="space-y-3 pl-5">
                    {lecturePlan.outline.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                        <span>{point}</span>
                    </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSchedule}>
                    Schedule This Lecture
                </Button>
            </CardFooter>
        </Card>
      )}

      <Card>
        <CardHeader>
            <CardTitle>Weekly Timetable</CardTitle>
            <CardDescription>View the timetable for each class.</CardDescription>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue={timetableClasses[0]} className="w-full">
                <TabsList className="flex flex-wrap h-auto">
                    {timetableClasses.map((className) => (
                        <TabsTrigger key={className} value={className}>{className}</TabsTrigger>
                    ))}
                </TabsList>
                {timetableClasses.map((className) => (
                    <TabsContent key={className} value={className}>
                        <div className="overflow-x-auto">
                            <Table className="min-w-full">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[150px]">Time</TableHead>
                                        <TableHead>Monday</TableHead>
                                        <TableHead>Tuesday</TableHead>
                                        <TableHead>Wednesday</TableHead>
                                        <TableHead>Thursday</TableHead>
                                        <TableHead>Friday</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {(classTimetables[className as keyof typeof classTimetables] || []).map((row: any, index: number) => (
                                        <TableRow key={index}>
                                            <TableCell className="font-semibold">{row.time}</TableCell>
                                            {row.isBreak ? (
                                                <TableCell colSpan={5} className="text-center font-semibold bg-muted/50 text-muted-foreground">
                                                    {row.breakText}
                                                </TableCell>
                                            ) : (
                                                days.map((day) => {
                                                    const cell = row[day as keyof typeof row] as { subject: string, teacher: string };
                                                    return (
                                                        <TableCell key={day}>
                                                            {cell ? (
                                                            <div>
                                                                <p className="font-medium">{cell.subject}</p>
                                                                <p className="text-xs text-muted-foreground">
                                                                    {cell.teacher}
                                                                </p>
                                                            </div>
                                                            ): null}
                                                        </TableCell>
                                                    )
                                                })
                                            )}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </CardContent>
      </Card>

    </div>
  );
}
