"use client";

import * as React from "react";
import { Bar, BarChart, XAxis, YAxis, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { Medication } from "@/lib/types";

const chartConfig = {
  taken: {
    label: "Taken",
    color: "hsl(var(--chart-2))",
  },
  total: {
    label: "Total",
    color: "hsl(var(--muted))",
  },
} satisfies ChartConfig;

const dailyData = [
  { date: 'Mon', taken: 3, total: 5 },
  { date: 'Tue', taken: 4, total: 5 },
  { date: 'Wed', taken: 5, total: 5 },
  { date: 'Thu', taken: 4, total: 5 },
  { date: 'Fri', taken: 3, total: 5 },
  { date: 'Sat', taken: 5, total: 5 },
  { date: 'Sun', taken: 5, total: 5 },
];


export function AdherenceChart({ medications }: { medications: Medication[] }) {
  const adherence = React.useMemo(() => {
    const totalDoses = medications.length;
    const takenDoses = medications.filter((m) => m.taken).length;
    return totalDoses > 0 ? (takenDoses / totalDoses) * 100 : 0;
  }, [medications]);

  const progress = adherence;
  const circleCircumference = 2 * Math.PI * 45; // 2 * pi * r

  return (
    <>
    <Card>
      <CardHeader>
        <CardTitle>Today's Adherence</CardTitle>
        <CardDescription>
          {Math.round(adherence)}% of doses taken today.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center items-center p-6">
        <div className="relative h-40 w-40">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              className="text-muted"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="45"
              cx="50"
              cy="50"
            />
            {/* Progress circle */}
            <circle
              className="text-primary"
              strokeWidth="10"
              strokeDasharray={circleCircumference}
              strokeDashoffset={circleCircumference - (progress / 100) * circleCircumference}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="45"
              cx="50"
              cy="50"
              style={{
                transform: 'rotate(-90deg)',
                transformOrigin: '50% 50%',
                transition: 'stroke-dashoffset 0.5s ease-out'
              }}
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <span className="text-3xl font-bold font-headline">{Math.round(progress)}%</span>
            <p className="text-xs text-muted-foreground">Complete</p>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card>
        <CardHeader>
          <CardTitle>Weekly Progress</CardTitle>
          <CardDescription>Doses taken this week</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-48 w-full">
            <BarChart accessibilityLayer data={dailyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Bar dataKey="total" fill="var(--color-total)" radius={5} stackId="a" />
              <Bar dataKey="taken" fill="var(--color-taken)" radius={5} stackId="a" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  );
}
