import Image from 'next/image';
import Link from 'next/link';
import { students } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PerformanceChart } from '@/app/(app)/students/[id]/components/performance-chart';
import { LearningRecommendations } from '@/app/(app)/students/[id]/components/learning-recommendations';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AITutor } from './components/ai-tutor';
import { Clock, FolderSync, BookOpen, FileText, Calendar, Sparkles, Bell, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// For demonstration, we'll use the first student as the "logged in" student.
const student = students[0];

const getAverageGrade = () => {
  if (student.grades.length === 0) return 0;
  const total = student.grades.reduce((acc, grade) => acc + grade.score, 0);
  return total / student.grades.length;
};

const getGradeBadgeVariant = (grade: number) => {
  if (grade >= 90) return 'default';
  if (grade >= 70) return 'secondary';
  return 'destructive';
};

const recentGrades = student.grades
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 5);

const schedule = [
  { time: '09:00 AM', subject: 'Mathematics', teacher: 'Mr. Carter', status: 'upcoming' },
  { time: '10:00 AM', subject: 'Science', teacher: 'Dr. Reed', status: 'upcoming' },
  { time: '11:00 AM', subject: 'History', teacher: 'Ms. Vance', status: 'ongoing' },
  { time: '01:00 PM', subject: 'English', teacher: 'Mr. Lee', status: 'finished' },
];

const notifications = [
  { id: 1, title: 'Exam table updated', description: 'Final term exam dates have been released.', date: '2 hours ago', type: 'update' },
  { id: 2, title: 'Lecture cancelled', description: 'English lecture by Mr. Lee is cancelled for today.', date: '1 day ago', type: 'alert' },
  { id: 3, title: 'Science Fair', description: 'Register now for the annual science fair.', date: '3 days ago', type: 'info' },
];

export default function StudentDashboardPage() {
  const avatar = PlaceHolderImages.find((img) => img.id === student.avatarId);
  const averageGrade = getAverageGrade();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-card p-6 rounded-xl border shadow-sm">
        {avatar && (
          <Image
            src={avatar.imageUrl}
            alt={student.name}
            width={100}
            height={100}
            className="rounded-full border-4 border-background shadow-md"
            data-ai-hint={avatar.imageHint}
          />
        )}
        <div className="text-center md:text-left pt-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome, {student.name}!
          </h1>
          <p className="text-muted-foreground mt-1 italic">
            "Your hard work today is the foundation for your success tomorrow."
          </p>
          <div className="mt-2 text-xl font-semibold text-primary">
            Average Grade: {averageGrade.toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Top 3 Sections: Schedule, Quick Actions, Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Schedule */}
        <Card className="flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="w-5 h-5 text-primary" /> Today's Schedule
            </CardTitle>
            <CardDescription>Your classes for today</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow space-y-4">
            {schedule.map((item, index) => (
              <div key={index} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex flex-col items-center justify-center min-w-[60px] text-xs font-bold bg-muted rounded-md p-1">
                  <span>{item.time.split(' ')[0]}</span>
                  <span className="text-[10px] text-muted-foreground">{item.time.split(' ')[1]}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.subject}</p>
                  <p className="text-xs text-muted-foreground">{item.teacher}</p>
                </div>
                <Badge variant={item.status === 'ongoing' ? 'default' : item.status === 'finished' ? 'secondary' : 'outline'} className="text-[10px] h-5">
                  {item.status}
                </Badge>
              </div>
            ))}
          </CardContent>
          <div className="p-4 pt-0">
             <Button variant="ghost" size="sm" className="w-full text-xs" asChild>
                <Link href="/lecture-scheduler">View Full Timetable <ArrowRight className="ml-2 h-3 w-3" /></Link>
             </Button>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="w-5 h-5 text-accent" /> Quick Actions
            </CardTitle>
            <CardDescription>Shortcuts to help you succeed</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col gap-4 justify-center">
            <Button className="w-full justify-start h-12 text-md" asChild>
                <Link href="#ai-tutor">
                    <Sparkles className="mr-3 h-5 w-5" />
                    Ask Gemini
                </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start h-12 text-md">
                <FolderSync className="mr-3 h-5 w-5" />
                My Notes (Google Drive)
            </Button>
            <Button variant="outline" className="w-full justify-start h-12 text-md" asChild>
                <Link href="/messages">
                    <FileText className="mr-3 h-5 w-5" />
                    Contact Teachers
                </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell className="w-5 h-5 text-yellow-500" /> Notifications
            </CardTitle>
            <CardDescription>Stay updated with school alerts</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow space-y-4">
            {notifications.map((notif) => (
              <div key={notif.id} className="border-l-4 border-primary pl-3 py-1 space-y-1">
                <p className="text-sm font-semibold">{notif.title}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{notif.description}</p>
                <p className="text-[10px] text-muted-foreground italic">{notif.date}</p>
              </div>
            ))}
          </CardContent>
           <div className="p-4 pt-0">
             <Button variant="ghost" size="sm" className="w-full text-xs" asChild>
                <Link href="/meetings">View All Announcements <ArrowRight className="ml-2 h-3 w-3" /></Link>
             </Button>
          </div>
        </Card>

      </div>

      {/* Main Content Area */}
      <div id="ai-tutor" className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
        <AITutor />
        <LearningRecommendations student={student} />
      </div>

      <PerformanceChart student={student} />

      <Card>
        <CardHeader>
          <CardTitle>My Recent Grades</CardTitle>
          <CardDescription>Your 5 most recent assessments.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentGrades.map((grade, index) => {
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-2 rounded-md hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium">{grade.subject}</p>
                    <p className="text-sm text-muted-foreground">
                       {new Date(grade.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <Badge variant={getGradeBadgeVariant(grade.score)}>
                    {grade.score}%
                  </Badge>
                  {grade.examPaperUrl && (
                    <Button asChild variant="outline" size="sm">
                      <Link href={grade.examPaperUrl} target="_blank">
                        <FileText className="mr-2 h-4 w-4" />
                        View Paper
                      </Link>
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
