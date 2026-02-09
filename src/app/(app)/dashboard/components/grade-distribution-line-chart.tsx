'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Line, XAxis, YAxis, ResponsiveContainer, LineChart as RechartsLineChart, CartesianGrid } from 'recharts';

const chartConfig = {
  count: {
    label: 'Students',
    color: 'hsl(var(--chart-1))',
  },
};

type ChartData = {
  grade: string;
  count: number;
}[];

export function GradeDistributionLineChart({ chartData }: { chartData: ChartData }) {
  return (
    <ChartContainer config={chartConfig} className="h-72 w-full">
      <ResponsiveContainer>
        <RechartsLineChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="grade" stroke="hsl(var(--foreground))" />
          <YAxis stroke="hsl(var(--foreground))" />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Line dataKey="count" type="monotone" stroke="var(--color-count)" strokeWidth={2} dot={true} />
        </RechartsLineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
