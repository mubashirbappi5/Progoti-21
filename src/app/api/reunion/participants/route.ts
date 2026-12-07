import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { getDb, schema } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db
      .select({
        fullName: schema.reunionRegistrations.fullName,
        status: schema.reunionRegistrations.status,
        createdAt: schema.reunionRegistrations.createdAt,
      })
      .from(schema.reunionRegistrations)
      .orderBy(asc(schema.reunionRegistrations.createdAt));

    return NextResponse.json({
      success: true,
      total: rows.length,
      participants: rows,
    });
  } catch (err) {
    console.error("Failed loading participants marquee:", err);
    return NextResponse.json({
      success: true,
      total: 0,
      participants: [],
    });
  }
}
