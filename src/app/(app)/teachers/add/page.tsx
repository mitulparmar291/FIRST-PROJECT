import { TeacherForm } from '../components/teacher-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AddTeacherPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
        <Button asChild variant="ghost">
            <Link href="/teachers" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Teachers
            </Link>
        </Button>

        <Card>
            <CardHeader>
                <CardTitle>Add New Faculty Member</CardTitle>
                <CardDescription>Enter the details for the new teacher to be added to the faculty list.</CardDescription>
            </CardHeader>
            <CardContent>
                <TeacherForm />
            </CardContent>
        </Card>
    </div>
  );
}
