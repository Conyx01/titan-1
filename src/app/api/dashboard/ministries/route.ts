import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    // Get ministry involvement statistics
    const ministryStats = await db.execute(sql`
      SELECT 
        ministry_id,
        ministry_name,
        total_members,
        active_members,
        active_leaders
      FROM ministry_involvement
      ORDER BY total_members DESC
    `);

    return NextResponse.json({
      ministries: ministryStats,
    });
  } catch (error) {
    console.error("Error fetching ministry statistics:", error);
    return NextResponse.json(
      { error: "Failed to fetch ministry statistics" },
      { status: 500 }
    );
  }
} 