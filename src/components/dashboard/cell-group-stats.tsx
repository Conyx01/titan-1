"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CellGroupStatsProps {
  data?: {
    cell_group_id: number;
    cell_group_name: string;
    total_members: number;
    active_members: number;
  }[];
}

export function CellGroupStats({ data = [] }: CellGroupStatsProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Cell Group</TableHead>
            <TableHead className="text-right">Total Members</TableHead>
            <TableHead className="text-right">Active Members</TableHead>
            <TableHead className="text-right">Participation Rate</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((group) => (
            <TableRow key={group.cell_group_id}>
              <TableCell className="font-medium">{group.cell_group_name}</TableCell>
              <TableCell className="text-right">{group.total_members}</TableCell>
              <TableCell className="text-right">{group.active_members}</TableCell>
              <TableCell className="text-right">
                {((group.active_members / group.total_members) * 100).toFixed(1)}%
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
} 