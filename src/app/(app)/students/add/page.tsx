import { StudentForm } from '../components/student-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AddStudentPage() {
  return (
    <div className="max-w-4xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle>Add New Student</CardTitle>
                <CardDescription>Fill out the form below to add a new student to the system.</CardDescription>
            </CardHeader>
            <CardContent>
                <StudentForm />
            </CardContent>
        </Card>
    </div>
  );
}
