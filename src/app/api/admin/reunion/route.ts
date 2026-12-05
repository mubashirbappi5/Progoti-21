import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশ।" },
      { status: 401 }
    );
  }

  try {
    const db = getDb();
    const registrations = await db
      .select()
      .from(schema.reunionRegistrations)
      .orderBy(desc(schema.reunionRegistrations.createdAt));

    const total = registrations.length;
    const pending = registrations.filter((r) => r.status === "pending").length;
    const approved = registrations.filter((r) => r.status === "approved").length;
    const rejected = registrations.filter((r) => r.status === "rejected").length;
    const totalCollected = approved * 500;

    return NextResponse.json({
      success: true,
      stats: { total, pending, approved, rejected, totalCollected },
      registrations,
    });
  } catch (err) {
    console.error("Admin reunion fetch error:", err);
    return NextResponse.json(
      { success: false, error: "তথ্য লোড করা সম্ভব হয়নি।" },
      { status: 500 }
    );
  }
}
