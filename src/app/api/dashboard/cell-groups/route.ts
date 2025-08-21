import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    // Get cell group participation statistics
    const cellGroupStats = await db.execute(sql`
      SELECT 
        cell_group_id,
        cell_group_name,
        total_members,
        active_members,
        visitors,
        children_count,
        youth_count,
        adult_count,
        elder_count
      FROM cell_group_participation
      ORDER BY total_members DESC
    `);

    return NextResponse.json({
      cellGroups: cellGroupStats,
    });
  } catch (error) {
    console.error("Error fetching cell group statistics:", error);
    return NextResponse.json(
      { error: "Failed to fetch cell group statistics" },
      { status: 500 }
    );
  }
} 