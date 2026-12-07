import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";

export const dynamic = "force-dynamic";

const DEFAULT_SETTINGS = {
  termStart: "2024-08-24T00:00:00+06:00",
  termEnd: "2027-08-24T00:00:00+06:00",
};

export async function GET() {
  try {
    const db = getDb();
    const [members, settingsRows] = await Promise.all([
      db
        .select()
        .from(schema.leadershipMembers)
        .orderBy(
          asc(schema.leadershipMembers.level),
          asc(schema.leadershipMembers.sortOrder),
          asc(schema.leadershipMembers.createdAt)
        ),
      db
        .select()
        .from(schema.leadershipSettings)
        .where(eq(schema.leadershipSettings.id, "default"))
        .limit(1),
    ]);

    const termSettings =
      settingsRows.length > 0
        ? {
            termStart: settingsRows[0].termStart,
            termEnd: settingsRows[0].termEnd,
          }
        : DEFAULT_SETTINGS;

    return NextResponse.json({
      success: true,
      members,
      termSettings,
    });
  } catch (err) {
    console.error("Fetch leadership error:", err);
    return NextResponse.json(
      { success: false, error: "তথ্য লোড করা সম্ভব হয়নি।" },
      { status: 500 }
    );
  }
}
