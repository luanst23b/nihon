"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface WeeklyActivityPoint {
  date: string;
  reviewed: number;
  quizAvg: number;
}

export function WeeklyActivityChart({
  data,
}: {
  data: WeeklyActivityPoint[];
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#dfd2b5" />
        <XAxis dataKey="date" fontSize={12} stroke="#6b4f39" />
        <YAxis fontSize={12} stroke="#6b4f39" />
        <Tooltip />
        <Bar
          dataKey="reviewed"
          name="Thẻ đã ôn"
          fill="#2a543d"
          radius={[6, 6, 0, 0]}
        />
        <Bar
          dataKey="quizAvg"
          name="Điểm Quiz (%)"
          fill="#a88548"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

