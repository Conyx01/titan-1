"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface AttendanceTrendsProps {
  data?: {
    date: string;
    men_count: number;
    women_count: number;
    youth_count: number;
    children_count: number;
  }[];
}

export function AttendanceTrends({ data = [] }: AttendanceTrendsProps) {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="men_count" name="Men" fill="#8884d8" />
        <Bar dataKey="women_count" name="Women" fill="#82ca9d" />
        <Bar dataKey="youth_count" name="Youth" fill="#ffc658" />
        <Bar dataKey="children_count" name="Children" fill="#ff8042" />
      </BarChart>
    </ResponsiveContainer>
  );
} 