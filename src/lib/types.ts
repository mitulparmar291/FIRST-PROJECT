export type Grade = {
  subject: string;
  score: number; // out of 100
  date: string; // YYYY-MM-DD
  examPaperUrl?: string;
};

export type Attendance = {
  date: string; // YYYY-MM-DD
  status: 'present' | 'absent' | 'late';
};

export type Student = {
  id: string;
  name: string;
  avatarId: string;
  classNo: string;
  rollNo: string;
  dateOfBirth: string; // YYYY-MM-DD
  admissionDate: string; // YYYY-MM-DD
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  grades: Grade[];
  attendance: Attendance[];
  currentUnderstanding: string;
  learningGoals: string;
};

export type Teacher = {
  id: string;
  name: string;
  avatarId: string;
  contact: {
    email: string;
    phone: string;
  };
  subjects: string[];
  department: 'Primary' | 'Science' | 'Sports' | 'Arts';
  qualification: string;
  experience: string;
  bio: string;
};
