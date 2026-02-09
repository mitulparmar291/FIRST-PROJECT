
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, ListChecks } from 'lucide-react';
import { students } from '@/lib/data';
import type { Student } from '@/lib/types';
import { GradeDistributionBarChart } from '@/app/(app)/dashboard/components/grade-distribution-bar-chart';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getAverageGrade = (student: Student) => {
  if (student.grades.length === 0) return 0;
  const total = student.grades.reduce((acc, grade) => acc + grade.score, 0);
  return total / student.grades.length;
};

const atRiskStudents = students.filter((s) => getAverageGrade(s) < 70);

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

const totalAttendance = students.flatMap(s => s.attendance).length;
const presentCount = students.flatMap(s => s.attendance).filter(a => a.status === 'present').length;
const absentCount = students.flatMap(s => s.attendance).filter(a => a.status === 'absent').length;
const lateCount = students.flatMap(s => s.attendance).filter(a => a.status === 'late').length;
const overallAttendanceRate = totalAttendance > 0 ? (presentCount / totalAttendance) * 100 : 0;


export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
        <p className="text-muted-foreground">
          Generate and view reports on student progress and school performance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
            <CardDescription>Overall grade distribution across all students.</CardDescription>
          </CardHeader>
          <CardContent>
            <GradeDistributionBarChart chartData={chartData} />
          </CardContent>
          <CardFooter>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Summary</CardTitle>
            <CardDescription>A summary of school-wide attendance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2">
                <ListChecks className="text-primary" />
                <p className="font-medium">Overall Attendance Rate</p>
              </div>
              <p className="font-bold text-lg text-primary">{overallAttendanceRate.toFixed(1)}%</p>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold">{presentCount}</p>
                <p className="text-sm text-muted-foreground">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-destructive">{absentCount}</p>
                <p className="text-sm text-muted-foreground">Absent</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-500">{lateCount}</p>
                <p className="text-sm text-muted-foreground">Late</p>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>At-Risk Students</CardTitle>
          <CardDescription>Students with an average grade below 70% who may need additional support.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Avatar</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Average Grade</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {atRiskStudents.map((student) => {
                const avatar = PlaceHolderImages.find((img) => img.id === student.avatarId);
                const avgGrade = getAverageGrade(student);
                return (
                  <TableRow key={student.id}>
                    <TableCell>
                      {avatar && (
                         <Avatar>
                          <AvatarImage src={avatar.imageUrl} alt={student.name} />
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.classNo}</TableCell>
                    <TableCell>
                      <Badge variant="destructive">{avgGrade.toFixed(1)}%</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                       <Button asChild variant="ghost" size="sm">
                        <Link href={`/students/${student.id}`}>
                          View Profile
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
         <CardFooter>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download List
            </Button>
          </CardFooter>
      </Card>
    </div>
  );
}
