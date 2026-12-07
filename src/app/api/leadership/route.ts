import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { getDb, schema } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const members = await db
      .select()
      .from(schema.leadershipMembers)
      .orderBy(
        asc(schema.leadershipMembers.level),
        asc(schema.leadershipMembers.sortOrder),
        asc(schema.leadershipMembers.createdAt)
      );

    return NextResponse.json({
      success: true,
      members,
    });
  } catch (err) {
    console.error("Fetch leadership error:", err);
    return NextResponse.json(
      { success: false, error: "তথ্য লোড করা সম্ভব হয়নি।" },
      { status: 500 }
    );
  }
}

