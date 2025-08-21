"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface MemberDemographicsProps {
  data?: {
    age_group: string;
    gender: string;
    total_members: number;
  }[];
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export function MemberDemographics({ data = [] }: MemberDemographicsProps) {
  // Transform data for the pie chart
  const chartData = data.reduce((acc, curr) => {
    const existingGroup = acc.find(item => item.name === curr.age_group);
    if (existingGroup) {
      existingGroup.value += curr.total_members;
    } else {
      acc.push({
        name: curr.age_group,
        value: curr.total_members,
      });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
} 