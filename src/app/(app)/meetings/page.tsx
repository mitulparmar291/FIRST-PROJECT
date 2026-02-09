import { CalendarDays, Users, Briefcase, School, User } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const meetings = [
  {
    title: "Weekly Staff Sync",
    date: "Every Monday",
    time: "3:00 PM - 4:00 PM",
    participants: "All Teachers",
    description: "Review of the past week's progress and planning for the upcoming week.",
    Icon: Briefcase,
    participantType: "staff" as const
  },
  {
    title: "Parent-Teacher Conference (Grade 10)",
    date: "October 28, 2024",
    time: "5:00 PM - 7:00 PM",
    participants: "Parents & Teachers",
    description: "Discussing the academic progress of students in the 10th Grade.",
    Icon: Users,
    participantType: "parents" as const
  },
  {
    title: "Student Council Meeting",
    date: "Every Friday",
    time: "1:30 PM - 2:30 PM",
    participants: "Student Council Members",
    description: "Planning for upcoming student events and activities.",
    Icon: User,
    participantType: "students" as const
  },
  {
    title: "Science Fair Committee",
    date: "November 4, 2024",
    time: "4:00 PM - 5:00 PM",
    participants: "Science Dept. & Volunteers",
    description: "Finalizing the arrangements for the annual school science fair.",
    Icon: School,
    participantType: "staff" as const
  },
  {
    title: "Quarterly School Board Meeting",
    date: "November 15, 2024",
    time: "6:00 PM - 8:00 PM",
    participants: "School Board & Admin",
    description: "Review of school performance, budget, and future planning. Open to the public.",
    Icon: Briefcase,
    participantType: "admin" as const
  },
];

const getParticipantBadgeVariant = (participantType: string) => {
    switch (participantType) {
        case 'parents':
            return 'default';
        case 'students':
            return 'secondary';
        case 'staff':
            return 'outline';
        case 'admin':
            return 'destructive';
        default:
            return 'secondary';
    }
}


export default function MeetingsPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Meetings & Announcements</h1>
        <p className="text-muted-foreground">
            Stay updated with the latest meeting schedules and school announcements.
        </p>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {meetings.map((meeting, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle>{meeting.title}</CardTitle>
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted">
                    <meeting.Icon className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
              <CardDescription>{meeting.date} at {meeting.time}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <p className="text-sm text-muted-foreground">{meeting.description}</p>
                <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">Participants:</p>
                    <Badge variant={getParticipantBadgeVariant(meeting.participantType)}>{meeting.participants}</Badge>
                </div>
            </CardContent>
            <CardFooter>
                 <Button className="w-full">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    Add to Calendar
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
