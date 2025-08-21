"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Overview } from "@/components/dashboard/overview";
import { MemberDemographics } from "@/components/dashboard/member-demographics";
import { AttendanceTrends } from "@/components/dashboard/attendance-trends";
import { CellGroupStats } from "@/components/dashboard/cell-group-stats";
import { MinistryStats } from "@/components/dashboard/ministry-stats";

interface DashboardData {
  members: {
    totalMembers: number;
    activeMembers: number;
    baptizedMembers: number;
    demographics: any[];
  };
  attendance: {
    trends: any[];
    averageAttendance: number;
  };
  cellGroups: {
    cellGroups: any[];
  };
  ministries: {
    ministries: any[];
  };
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [membersRes, attendanceRes, cellGroupsRes, ministriesRes] = await Promise.all([
          fetch("/api/dashboard/members"),
          fetch("/api/dashboard/attendance"),
          fetch("/api/dashboard/cell-groups"),
          fetch("/api/dashboard/ministries"),
        ]);

        if (!membersRes.ok || !attendanceRes.ok || !cellGroupsRes.ok || !ministriesRes.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const [members, attendance, cellGroups, ministries] = await Promise.all([
          membersRes.json(),
          attendanceRes.json(),
          cellGroupsRes.json(),
          ministriesRes.json(),
        ]);

        setData({
          members,
          attendance,
          cellGroups,
          ministries,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-xl border bg-card p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              </div>
              <div className="h-8 w-16 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        </div>
        <div className="rounded-lg border border-destructive p-4 text-destructive">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="groups">Groups</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border bg-card p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="text-sm font-medium">Total Members</h3>
              </div>
              <div className="text-2xl font-bold">{data?.members.totalMembers}</div>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="text-sm font-medium">Active Members</h3>
              </div>
              <div className="text-2xl font-bold">{data?.members.activeMembers}</div>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="text-sm font-medium">Baptized Members</h3>
              </div>
              <div className="text-2xl font-bold">{data?.members.baptizedMembers}</div>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="text-sm font-medium">Average Attendance</h3>
              </div>
              <div className="text-2xl font-bold">{data?.attendance.averageAttendance}</div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <Overview data={data?.attendance.trends} />
            </div>
            <div className="col-span-3">
              <MemberDemographics data={data?.members.demographics} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="members" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <MemberDemographics data={data?.members.demographics} />
            </div>
            <div className="col-span-3">
              <MinistryStats data={data?.ministries.ministries} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="attendance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <AttendanceTrends data={data?.attendance.trends} />
            </div>
            <div className="col-span-3">
              <Overview data={data?.attendance.trends} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="groups" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <CellGroupStats data={data?.cellGroups.cellGroups} />
            </div>
            <div className="col-span-3">
              <MinistryStats data={data?.ministries.ministries} />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
} 