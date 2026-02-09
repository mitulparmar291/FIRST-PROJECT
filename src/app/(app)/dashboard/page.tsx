import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { BarChart, Users, AlertTriangle, Calendar, FolderSync, TrendingUp, Award, Clock } from 'lucide-react';
import { students } from '@/lib/data';
import type { Student } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { GradeDistributionBarChart } from './components/grade-distribution-bar-chart';
import { GradeDistributionLineChart } from './components/grade-distribution-line-chart';
import { GradeDistributionPieChart } from './components/grade-distribution-pie-chart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const getAverageGrade = (student: Student) => {
  if (student.grades.length === 0) return 0;
  const total = student.grades.reduce((acc, grade) => acc + grade.score, 0);
  return total / student.grades.length;
};

const atRiskStudents = students.filter((s) => getAverageGrade(s) < 70).length;

const gradeDistribution = students.reduce(
  (acc, student) => {
    const avgGrade = getAverageGrade(student);
    if (avgGrade >= 90) acc.A++;
    else if (avgGrade >= 80) acc.B++;
    else if (avgGrade >= 70) acc.C++;
    else if (avgGrade >= 60) acc.D++;
    else acc.F++;
    return acc;
  },
  { A: 0, B: 0, C: 0, D: 0, F: 0 }
);

const chartData = [
  { grade: 'A', count: gradeDistribution.A, fill: 'hsl(var(--chart-2))' },
  { grade: 'B', count: gradeDistribution.B, fill: 'hsl(var(--chart-1))' },
  { grade: 'C', count: gradeDistribution.C, fill: 'hsl(var(--chart-3))' },
  { grade: 'D', count: gradeDistribution.D, fill: 'hsl(var(--chart-4))' },
  { grade: 'F', count: gradeDistribution.F, fill: 'hsl(var(--chart-5))' },
];

const heroImage = PlaceHolderImages.find((img) => img.id === 'dashboard-hero');

const allGrades = students.flatMap((s) => s.grades.map((g) => g.score));
const overallAverageScore =
  allGrades.length > 0
    ? allGrades.reduce((acc, score) => acc + score, 0) / allGrades.length
    : 0;

const getLetterGradeWithModifier = (score: number) => {
  if (score >= 97) return 'A+';
  if (score >= 93) return 'A';
  if (score >= 90) return 'A-';
  if (score >= 87) return 'B+';
  if (score >= 83) return 'B';
  if (score >= 80) return 'B-';
  if (score >= 77) return 'C+';
  if (score >= 73) return 'C';
  if (score >= 70) return 'C-';
  if (score >= 60) return 'D';
  return 'F';
};

const overallLetterGrade = getLetterGradeWithModifier(overallAverageScore);

const recentGrades = students
  .flatMap((student) =>
    student.grades.map((grade) => ({
      ...grade,
      studentName: student.name,
      studentId: student.id,
      avatarId: student.avatarId,
    }))
  )
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 5);

const getGradeBadgeVariant = (grade: number) => {
  if (grade >= 90) return 'default';
  if (grade >= 70) return 'secondary';
  return 'destructive';
};

export default function DashboardPage() {
  return (
    <div className="space-y-6 relative pb-10">
      {/* Decorative Background Photo (Fixed & Blurred for aesthetic) */}
      <div className="absolute top-0 left-0 w-full h-[500px] pointer-events-none -z-10 opacity-5">
         {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt="background"
              fill
              className="object-cover blur-2xl"
            />
         )}
      </div>

      {/* Hero Welcome Section */}
      <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <Badge className="mb-4 bg-primary/80 backdrop-blur-md">Academic Year 2024-25</Badge>
                    <h1 className="text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
                        Welcome back, Professor!
                    </h1>
                    <p className="text-xl text-white/80 mt-2 max-w-lg font-light">
                        "Teaching is the one profession that creates all other professions."
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button className="bg-white text-primary hover:bg-white/90 shadow-lg">
                        <Clock className="mr-2 h-4 w-4" /> Today's Agenda
                    </Button>
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 backdrop-blur-sm">
                        <TrendingUp className="mr-2 h-4 w-4" /> Analytics
                    </Button>
                </div>
            </div>
        </div>
      </div>

      {/* Key Stats Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="relative overflow-hidden group border-none shadow-md bg-white dark:bg-zinc-900">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
            <Users className="h-16 w-16 text-primary" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Total Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">{students.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Actively enrolled this semester</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden group border-none shadow-md bg-white dark:bg-zinc-900">
           <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
            <Award className="h-16 w-16 text-accent" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Overall Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-accent">{overallLetterGrade}</div>
            <p className="text-xs text-muted-foreground mt-1">Average Grade ({overallAverageScore.toFixed(1)}%)</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden group border-none shadow-md bg-white dark:bg-zinc-900">
           <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
            <AlertTriangle className="h-16 w-16 text-destructive" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Students at Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-destructive">{atRiskStudents}</div>
            <p className="text-xs text-muted-foreground mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-white/5">
          <CardHeader className="border-b bg-muted/30">
            <CardTitle className="text-xl">Recent Assessments</CardTitle>
            <CardDescription>A real-time look at the latest student submissions.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-5">
              {recentGrades.map((grade, index) => {
                const avatar = PlaceHolderImages.find(p => p.id === grade.avatarId);
                return (
                  <div key={index} className="flex items-center gap-4 group cursor-pointer hover:bg-muted/30 p-2 rounded-xl transition-all">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      {avatar && <AvatarImage src={avatar.imageUrl} alt={grade.studentName} />}
                      <AvatarFallback className="bg-primary/10 text-primary">{grade.studentName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-bold text-sm">
                        <Link href={`/students/${grade.studentId}`} className="hover:text-primary transition-colors">
                          {grade.studentName}
                        </Link>
                      </p>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Badge variant="outline" className="text-[10px] h-4 py-0">{grade.subject}</Badge>
                        <span className="text-[10px]">• 2 hours ago</span>
                      </div>
                    </div>
                    <div className="text-right">
                       <Badge variant={getGradeBadgeVariant(grade.score)} className="text-sm px-3">{grade.score}%</Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
          <div className="p-4 pt-0 border-t flex justify-center">
             <Button variant="ghost" size="sm" className="w-full text-primary" asChild>
                <Link href="/reports">View Detailed Report <TrendingUp className="ml-2 h-4 w-4" /></Link>
             </Button>
          </div>
        </Card>

         <Card className="shadow-lg border-white/5">
            <CardHeader className="border-b bg-muted/30">
                <CardTitle className="text-xl">School Metrics</CardTitle>
                <CardDescription>Key performance indicators for the faculty.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-8">
                <div className="flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary"><Users className="h-5 w-5" /></div>
                        <p className="text-sm font-medium">Average Attendance</p>
                    </div>
                    <p className="text-lg font-bold text-primary">98.5%</p>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-accent/5 border border-accent/10">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-accent/10 rounded-lg text-accent"><Award className="h-5 w-5" /></div>
                        <p className="text-sm font-medium">Passing Rate</p>
                    </div>
                    <p className="text-lg font-bold text-accent">92%</p>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-muted border">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-muted-foreground/10 rounded-lg text-muted-foreground"><Clock className="h-5 w-5" /></div>
                        <p className="text-sm font-medium">Subjects Taught</p>
                    </div>
                    <p className="text-lg font-bold">12</p>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-muted border">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-muted-foreground/10 rounded-lg text-muted-foreground"><Users className="h-5 w-5" /></div>
                        <p className="text-sm font-medium">Student-Teacher Ratio</p>
                    </div>
                    <p className="text-lg font-bold">15:1</p>
                </div>
            </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-none shadow-inner">
        <CardHeader>
            <CardTitle className="text-lg font-bold">Cloud Sync & Productivity</CardTitle>
            <CardDescription>Manage your curriculum and schedules across Google services.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" className="w-full sm:w-auto bg-white/50 backdrop-blur-sm shadow-sm">
                <Calendar className="mr-2 h-4 w-4 text-primary" />
                Sync with Google Calendar
            </Button>
            <Button variant="outline" className="w-full sm:w-auto bg-white/50 backdrop-blur-sm shadow-sm">
                <FolderSync className="mr-2 h-4 w-4 text-accent" />
                Sync with Google Drive
            </Button>
        </CardContent>
      </Card>

      <Card className="shadow-2xl border-white/5">
        <CardHeader className="bg-muted/30 border-b">
          <CardTitle className="text-xl">Grade Distribution Analytics</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <Tabs defaultValue="bar" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="bar">Bar Chart</TabsTrigger>
              <TabsTrigger value="line">Trend Line</TabsTrigger>
              <TabsTrigger value="pie">Breakdown Pie</TabsTrigger>
            </TabsList>
            <TabsContent value="bar" className="mt-0">
              <GradeDistributionBarChart chartData={chartData} />
            </TabsContent>
            <TabsContent value="line" className="mt-0">
              <GradeDistributionLineChart chartData={chartData} />
            </TabsContent>
            <TabsContent value="pie" className="mt-0">
              <GradeDistributionPieChart chartData={chartData} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
