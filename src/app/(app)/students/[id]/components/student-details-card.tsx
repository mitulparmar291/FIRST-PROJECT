import type { Student } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Mail, Phone, Home, Calendar, ClipboardList, Library, Hash } from 'lucide-react';

export function StudentDetailsCard({ student }: { student: Student }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Information</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="flex items-start gap-3">
          <User className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.name}</p>
            <p className="text-sm text-muted-foreground">Full Name</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Library className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.classNo}</p>
            <p className="text-sm text-muted-foreground">Class</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Hash className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.rollNo}</p>
            <p className="text-sm text-muted-foreground">Roll No.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Calendar className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.dateOfBirth}</p>
            <p className="text-sm text-muted-foreground">Date of Birth</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Mail className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.contact.email}</p>
            <p className="text-sm text-muted-foreground">Email</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.contact.phone}</p>
            <p className="text-sm text-muted-foreground">Phone</p>
          </div>
        </div>
        <div className="flex items-start gap-3 md:col-span-2">
          <Home className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.contact.address}</p>
            <p className="text-sm text-muted-foreground">Address</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <ClipboardList className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
          <div>
            <p className="font-semibold">{student.admissionDate}</p>
            <p className="text-sm text-muted-foreground">Admission Date</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
