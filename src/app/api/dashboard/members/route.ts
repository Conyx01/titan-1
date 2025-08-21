import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { member } from "@/lib/db/schema";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    // Get total members count
    const totalMembers = await db
      .select({ count: sql<number>`count(*)` })
      .from(member);

    // Get active members count
    const activeMembers = await db
      .select({ count: sql<number>`count(*)` })
      .from(member)
      .where(sql`${member.status} = 'member'`);

    // Get baptized members count
    const baptizedMembers = await db
      .select({ count: sql<number>`count(*)` })
      .from(member)
      .where(sql`${member.baptismStatus} = true`);

    // Get member demographics by age group
    const demographics = await db.execute(sql`
      SELECT 
        age_group,
        gender,
        COUNT(*) as total_members,
        COUNT(CASE WHEN status = 'member' THEN 1 END) as active_members,
        COUNT(CASE WHEN status = 'visitor' THEN 1 END) as visitors,
        COUNT(CASE WHEN status = 'inactive' THEN 1 END) as inactive_members,
        COUNT(CASE WHEN baptism_status = true THEN 1 END) as baptized_members
      FROM member
      GROUP BY age_group, gender
    `);

    return NextResponse.json({
      totalMembers: totalMembers[0].count,
      activeMembers: activeMembers[0].count,
      baptizedMembers: baptizedMembers[0].count,
      demographics,
    });
  } catch (error) {
    console.error("Error fetching member statistics:", error);
    return NextResponse.json(
      { error: "Failed to fetch member statistics" },
      { status: 500 }
    );
  }
} 