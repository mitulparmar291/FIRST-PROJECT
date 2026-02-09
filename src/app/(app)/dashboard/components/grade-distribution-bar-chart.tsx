'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Bar, XAxis, YAxis, ResponsiveContainer, BarChart as RechartsBarChart, Cell } from 'recharts';

const chartConfig = {
  count: {
    label: 'Students',
  },
};

type ChartData = {
  grade: string;
  count: number;
  fill: string;
}[];

export function GradeDistributionBarChart({ chartData }: { chartData: ChartData }) {
  return (
    <ChartContainer config={chartConfig} className="h-72 w-full">
      <ResponsiveContainer>
        <RechartsBarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <XAxis dataKey="grade" stroke="hsl(var(--foreground))" />
          <YAxis stroke="hsl(var(--foreground))" />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {chartData.map((entry) => (
              <Cell key={`cell-${entry.grade}`} fill={entry.fill} />
            ))}
          </Bar>
        </RechartsBarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
