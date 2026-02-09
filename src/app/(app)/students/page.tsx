import Link from 'next/link';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, ArrowUpRight } from 'lucide-react';
import { students } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Student } from '@/lib/types';

const getAverageGrade = (student: Student) => {
  if (student.grades.length === 0) return 0;
  const total = student.grades.reduce((acc, grade) => acc + grade.score, 0);
  return Math.round(total / student.grades.length);
};

const getGradeBadgeVariant = (grade: number) => {
  if (grade >= 90) return 'default';
  if (grade >= 70) return 'secondary';
  return 'destructive';
};

export default function StudentsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Students</CardTitle>
            <CardDescription>Manage your students and view their progress.</CardDescription>
        </div>
        <Button asChild>
          <Link href="/students/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Student
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Avatar</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Admission Date</TableHead>
              <TableHead>Avg. Grade</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => {
              const avatar = PlaceHolderImages.find((img) => img.id === student.avatarId);
              const avgGrade = getAverageGrade(student);
              return (
                <TableRow key={student.id}>
                  <TableCell>
                    {avatar && (
                      <Image
                        src={avatar.imageUrl}
                        alt={student.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                        data-ai-hint={avatar.imageHint}
                      />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.admissionDate}</TableCell>
                  <TableCell>
                    <Badge variant={getGradeBadgeVariant(avgGrade)}>{avgGrade}%</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/students/${student.id}`}>
                        View Details
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
