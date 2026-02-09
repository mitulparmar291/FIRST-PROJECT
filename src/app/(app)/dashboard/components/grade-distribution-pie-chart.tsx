'use client';

import * as React from 'react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Pie, ResponsiveContainer, PieChart as RechartsPieChart, Cell } from 'recharts';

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


export function GradeDistributionPieChart({ chartData }: { chartData: ChartData }) {
  return (
    <ChartContainer config={chartConfig} className="h-72 w-full">
      <ResponsiveContainer>
        <RechartsPieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="grade"
            innerRadius={60}
            strokeWidth={5}
          >
            {chartData.map((entry) => (
              <Cell key={`cell-${entry.grade}`} fill={entry.fill} />
            ))}
          </Pie>
           <ChartLegend
            content={<ChartLegendContent nameKey="grade" />}
            className="-translate-y-[10%] flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
