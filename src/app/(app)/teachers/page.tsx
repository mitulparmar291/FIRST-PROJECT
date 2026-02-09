import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { teachers } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Mail, ArrowRight, UserPlus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

export default function TeachersPage() {
  const primaryTeachers = teachers.filter(t => t.department === 'Primary');
  const scienceTeachers = teachers.filter(t => t.department === 'Science');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Our Faculty</h1>
          <p className="text-muted-foreground">
            Dedicated educators for Primary and Science education.
          </p>
        </div>
        <Button asChild>
          <Link href="/teachers/add">
            <UserPlus className="mr-2 h-4 w-4" />
            Add Teacher
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="primary">Primary</TabsTrigger>
          <TabsTrigger value="science">Science</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-6">
            <TeacherGrid teachers={teachers} />
        </TabsContent>
        <TabsContent value="primary" className="mt-6">
            <TeacherGrid teachers={primaryTeachers} />
        </TabsContent>
        <TabsContent value="science" className="mt-6">
            <TeacherGrid teachers={scienceTeachers} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TeacherGrid({ teachers }: { teachers: typeof import('@/lib/data').teachers }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {teachers.map((teacher) => {
        const avatar = PlaceHolderImages.find((img) => img.id === teacher.avatarId);
        return (
          <Card key={teacher.id} className="flex flex-col hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="w-16 h-16 border">
                {avatar && <AvatarImage src={avatar.imageUrl} alt={teacher.name} />}
                <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">{teacher.name}</CardTitle>
                <CardDescription>{teacher.department} Department</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <h4 className="font-semibold mb-2 text-sm">Subjects</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {teacher.subjects.map((subject) => (
                  <Badge key={subject} variant="secondary">
                    {subject}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 italic">
                "{teacher.bio}"
              </p>
            </CardContent>
            <CardFooter className="flex justify-between items-center border-t pt-4">
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Mail className="w-3 h-3" />
                <span>{teacher.contact.email}</span>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link href={`/teachers/${teacher.id}`}>
                  Profile <ArrowRight className="ml-2 h-3 w-3" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
