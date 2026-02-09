'use client';

import React from 'react';
import type { Student } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

export function AttendanceHistory({ student }: { student: Student }) {
  // Convert attendance status to points for the chart
  const chartData = student.attendance.map((a) => ({
    date: new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    val: a.status === 'present' ? 100 : a.status === 'late' ? 50 : 0,
    status: a.status,
  }));

  const chartConfig = {
    val: {
      label: 'Attendance Status',
      color: 'hsl(var(--primary))',
    },
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20">Present</Badge>;
      case 'absent':
        return <Badge variant="destructive" className="bg-destructive/10 text-destructive hover:bg-destructive/20">Absent</Badge>;
      case 'late':
        return <Badge className="bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20">Late</Badge>;
      default:
        return <Badge variant="outline">N/A</Badge>;
    }
  };

  const presentCount = student.attendance.filter(a => a.status === 'present').length;
  const attendanceRate = student.attendance.length > 0 ? (presentCount / student.attendance.length) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Rate</CardTitle>
            <CardDescription>Overall attendance percentage this semester.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-6">
            <div className="text-6xl font-bold text-primary mb-2">{attendanceRate.toFixed(1)}%</div>
            <p className="text-sm text-muted-foreground">{presentCount} days present out of {student.attendance.length} school days.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Trend</CardTitle>
            <CardDescription>Visual status history (Top: Present, Middle: Late, Bottom: Absent)</CardDescription>
          </CardHeader>
          <CardContent className="h-40">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                  <XAxis dataKey="date" hide />
                  <YAxis domain={[0, 100]} hide />
                  <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  <Line 
                    type="stepAfter" 
                    dataKey="val" 
                    stroke="var(--color-val)" 
                    strokeWidth={2} 
                    dot={{ r: 3, fill: 'var(--color-val)' }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Attendance Log</CardTitle>
          <CardDescription>History of all marked attendance records.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Day</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {student.attendance.map((a, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{a.date}</TableCell>
                  <TableCell>{new Date(a.date).toLocaleDateString('en-US', { weekday: 'long' })}</TableCell>
                  <TableCell>{getStatusBadge(a.status)}</TableCell>
                </TableRow>
              )).reverse()}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
