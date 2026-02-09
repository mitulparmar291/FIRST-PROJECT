import Image from 'next/image';
import { notFound } from 'next/navigation';
import { students } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StudentDetailsCard } from './components/student-details-card';
import { PerformanceChart } from './components/performance-chart';
import { PerformancePrediction } from './components/performance-prediction';
import { LearningRecommendations } from './components/learning-recommendations';
import { CommunicationPortal } from './components/communication-portal';
import { AttendanceHistory } from './components/attendance-history';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, FolderSync } from 'lucide-react';

export default function StudentDetailPage({ params }: { params: { id: string } }) {
  const student = students.find((s) => s.id === params.id);

  if (!student) {
    notFound();
  }

  const avatar = PlaceHolderImages.find((img) => img.id === student.avatarId);
  const averageGrade =
    student.grades.reduce((acc, g) => acc + g.score, 0) / student.grades.length || 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start gap-6">
        {avatar && (
          <Image
            src={avatar.imageUrl}
            alt={student.name}
            width={150}
            height={150}
            className="rounded-full border-4 border-card shadow-md"
            data-ai-hint={avatar.imageHint}
          />
        )}
        <div className="pt-4">
          <h1 className="text-3xl font-bold tracking-tight">{student.name}</h1>
          <p className="text-muted-foreground mt-1">Student ID: {student.id}</p>
          <div className="mt-2 text-2xl font-semibold text-primary">
            Average Grade: {averageGrade.toFixed(1)}%
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 h-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
            <StudentDetailsCard student={student} />
        </TabsContent>
        <TabsContent value="performance">
            <PerformanceChart student={student} />
        </TabsContent>
        <TabsContent value="attendance">
            <AttendanceHistory student={student} />
        </TabsContent>
        <TabsContent value="ai-insights">
            <div className="grid gap-6 lg:grid-cols-2">
                <PerformancePrediction student={student} />
                <LearningRecommendations student={student} />
            </div>
        </TabsContent>
        <TabsContent value="communication">
            <CommunicationPortal student={student} />
        </TabsContent>
        <TabsContent value="integrations">
            <Card>
                <CardHeader>
                    <CardTitle>Google Integrations</CardTitle>
                    <CardDescription>Manage Google service integrations for {student.name}.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                            <p className="font-medium">Google Calendar</p>
                            <p className="text-sm text-muted-foreground">Sync student's schedule with Google Calendar.</p>
                        </div>
                        <Button variant="outline">
                            <Calendar className="mr-2 h-4 w-4" />
                            Sync Calendar
                        </Button>
                     </div>
                     <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                            <p className="font-medium">Google Drive</p>
                            <p className="text-sm text-muted-foreground">Sync student's documents and grades with Google Drive.</p>
                        </div>
                        <Button variant="outline">
                            <FolderSync className="mr-2 h-4 w-4" />
                            Sync Drive
                        </Button>
                     </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
