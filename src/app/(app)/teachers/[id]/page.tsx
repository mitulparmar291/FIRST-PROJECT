import Image from 'next/image';
import { notFound } from 'next/navigation';
import { teachers } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, GraduationCap, Briefcase, BookOpen, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TeacherProfilePage({ params }: { params: { id: string } }) {
  const teacher = teachers.find((t) => t.id === params.id);

  if (!teacher) {
    notFound();
  }

  const avatar = PlaceHolderImages.find((img) => img.id === teacher.avatarId);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button asChild variant="ghost" className="mb-4">
        <Link href="/teachers">← Back to Teachers</Link>
      </Button>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-card p-8 rounded-xl border shadow-sm">
        <div className="relative w-48 h-48 flex-shrink-0">
          {avatar && (
            <Image
              src={avatar.imageUrl}
              alt={teacher.name}
              fill
              className="rounded-2xl object-cover border-4 border-background shadow-lg"
              data-ai-hint={avatar.imageHint}
            />
          )}
        </div>
        <div className="flex-1 text-center md:text-left space-y-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{teacher.name}</h1>
            <Badge className="mt-2 text-md px-3 py-1">{teacher.department} Department</Badge>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4" />
              <span className="text-sm">{teacher.contact.email}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span className="text-sm">{teacher.contact.phone}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-2 justify-center md:justify-start">
             {teacher.subjects.map((sub) => (
                 <Badge key={sub} variant="outline" className="bg-primary/5">{sub}</Badge>
             ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Biodata & Bio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                <Quote className="w-8 h-8 text-primary/40 flex-shrink-0" />
                <p className="text-lg italic text-foreground/80 leading-relaxed">
                    {teacher.bio}
                </p>
             </div>
             <div className="space-y-4 pt-4">
                <h3 className="font-semibold text-lg border-b pb-2">Professional Philosophy</h3>
                <p className="text-muted-foreground">
                    As an educator at EduAI, I believe in nurturing the innate curiosity of every student. 
                    Education is not just about memorizing facts, but about developing the ability to think 
                    critically and solve problems in the real world.
                </p>
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Credentials</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Qualification</p>
                <p className="font-medium">{teacher.qualification}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg text-accent">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Experience</p>
                <p className="font-medium">{teacher.experience}</p>
              </div>
            </div>

            <div className="pt-4 border-t">
                 <p className="text-sm font-semibold mb-2">Academic Interests</p>
                 <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-4">
                    <li>Educational Technology</li>
                    <li>Student Psychology</li>
                    <li>Modern Curriculum Design</li>
                 </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
