'use client';

import React, { useState, useMemo } from 'react';
import { students } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { UserCheck, CheckCircle, XCircle, Clock } from 'lucide-react';

const classNames = Array.from(new Set(students.map((s) => s.classNo))).sort();

export default function AttendancePage() {
  const [selectedClass, setSelectedClass] = useState(classNames[0]);

  const classStudents = useMemo(() => {
    return students.filter((s) => s.classNo === selectedClass);
  }, [selectedClass]);

  // Mock attendance trend for the class
  const trendData = [
    { date: 'Mon', attendance: 95 },
    { date: 'Tue', attendance: 92 },
    { date: 'Wed', attendance: 98 },
    { date: 'Thu', attendance: 89 },
    { date: 'Fri', attendance: 94 },
  ];

  const chartConfig = {
    attendance: {
      label: 'Attendance %',
      color: 'hsl(var(--primary))',
    },
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20 border-green-500/20">Present</Badge>;
      case 'absent':
        return <Badge variant="destructive" className="bg-destructive/10 text-destructive hover:bg-destructive/20 border-destructive/20">Absent</Badge>;
      case 'late':
        return <Badge className="bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20 border-yellow-500/20">Late</Badge>;
      default:
        return <Badge variant="outline">Not Marked</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance Manager</h1>
          <p className="text-muted-foreground">Monitor and mark daily attendance for each class.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium bg-muted p-2 rounded-lg">
          <UserCheck className="w-4 h-4 text-primary" />
          <span>Today: {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Class Attendance Trend</CardTitle>
            <CardDescription>Daily attendance percentage for {selectedClass}</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} hide />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="attendance" 
                    stroke="var(--color-attendance)" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: 'var(--color-attendance)' }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Attendance Tracking</CardTitle>
            <CardDescription>Mark attendance for students in class {selectedClass}</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedClass} onValueChange={setSelectedClass} className="w-full">
              <TabsList className="mb-4 flex-wrap h-auto">
                {classNames.map((cn) => (
                  <TabsTrigger key={cn} value={cn}>Class {cn}</TabsTrigger>
                ))}
              </TabsList>
              
              <TabsContent value={selectedClass}>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[80px]">Student</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classStudents.map((student) => {
                      const avatar = PlaceHolderImages.find((img) => img.id === student.avatarId);
                      const todayStatus = student.attendance[student.attendance.length - 1]?.status || 'present';
                      
                      return (
                        <TableRow key={student.id}>
                          <TableCell>
                            <Avatar className="w-10 h-10 border">
                              {avatar && <AvatarImage src={avatar.imageUrl} />}
                              <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          </TableCell>
                          <TableCell className="font-medium">{student.name}</TableCell>
                          <TableCell>{getStatusBadge(todayStatus)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50">
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                                <XCircle className="w-4 h-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50">
                                <Clock className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
