"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface MinistryStatsProps {
  data?: {
    ministry_id: number;
    ministry_name: string;
    total_members: number;
    active_members: number;
    active_leaders: number;
  }[];
}

export function MinistryStats({ data = [] }: MinistryStatsProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ministry</TableHead>
            <TableHead className="text-right">Total Members</TableHead>
            <TableHead className="text-right">Active Members</TableHead>
            <TableHead className="text-right">Active Leaders</TableHead>
            <TableHead className="text-right">Participation Rate</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((ministry) => (
            <TableRow key={ministry.ministry_id}>
              <TableCell className="font-medium">{ministry.ministry_name}</TableCell>
              <TableCell className="text-right">{ministry.total_members}</TableCell>
              <TableCell className="text-right">{ministry.active_members}</TableCell>
              <TableCell className="text-right">{ministry.active_leaders}</TableCell>
              <TableCell className="text-right">
                {((ministry.active_members / ministry.total_members) * 100).toFixed(1)}%
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
} 