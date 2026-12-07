import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { getDb, schema } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const receivers = await db
      .select()
      .from(schema.cashReceivers)
      .orderBy(asc(schema.cashReceivers.createdAt));

    return NextResponse.json({ success: true, receivers });
  } catch (err) {
    console.error("Fetch cash receivers error:", err);
    return NextResponse.json({ success: true, receivers: [] });
  }
}
