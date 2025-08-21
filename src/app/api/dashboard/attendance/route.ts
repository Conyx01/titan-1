import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sql } from "drizzle-orm";

type AverageAttendance = {
  average_attendance: number;
} & Record<string, unknown>;

export async function GET() {
  try {
    // Get attendance trends for the last 4 weeks
    const attendanceTrends = await db.execute(sql`
      SELECT 
        date,
        week_number,
        month,
        year,
        service_type,
        total_count,
        men_count,
        women_count,
        youth_count,
        children_count
      FROM attendance_trends
      WHERE date >= CURRENT_DATE - INTERVAL '4 weeks'
      ORDER BY date ASC
    `);

    // Calculate average attendance
    const averageAttendance = await db.execute<AverageAttendance>(sql`
      SELECT 
        ROUND(AVG(total_count)) as average_attendance
      FROM attendance_trends
      WHERE date >= CURRENT_DATE - INTERVAL '4 weeks'
    `);

    return NextResponse.json({
      trends: attendanceTrends,
      averageAttendance: averageAttendance.rows[0].average_attendance,
    });
  } catch (error) {
    console.error("Error fetching attendance trends:", error);
    return NextResponse.json(
      { error: "Failed to fetch attendance trends" },
      { status: 500 }
    );
  }
} 