'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import type { Student } from '@/lib/types';

export function PerformanceChart({ student }: { student: Student }) {
  // Aggregate grades by date
  const aggregatedGrades: { [key: string]: { [subject: string]: number } } = {};
  const subjects = [...new Set(student.grades.map(g => g.subject))];

  student.grades.forEach(grade => {
    if (!aggregatedGrades[grade.date]) {
      aggregatedGrades[grade.date] = {};
    }
    aggregatedGrades[grade.date][grade.subject] = grade.score;
  });

  const chartData = Object.keys(aggregatedGrades).sort().map(date => {
    return {
      date,
      ...aggregatedGrades[date]
    };
  });
  
  const chartConfig = subjects.reduce((config, subject, index) => {
    config[subject] = {
      label: subject,
      color: `hsl(var(--chart-${(index % 5) + 1}))`,
    };
    return config;
  }, {} as any);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Grade History</CardTitle>
        <CardDescription>Visualizing grade trends over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-72 w-full">
            <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                        dataKey="date" 
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
                    />
                    <YAxis domain={[0, 100]} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    {subjects.map(subject => (
                        <Line
                            key={subject}
                            dataKey={subject}
                            type="monotone"
                            stroke={chartConfig[subject]?.color}
                            strokeWidth={2}
                            dot={true}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
