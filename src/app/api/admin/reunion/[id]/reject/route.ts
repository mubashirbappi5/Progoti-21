import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশ।" },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const db = getDb();

    await db
      .update(schema.reunionRegistrations)
      .set({
        status: "rejected",
        updatedAt: new Date(),
      })
      .where(eq(schema.reunionRegistrations.id, id));

    return NextResponse.json({
      success: true,
      message: "আবেদনটি বাতিল (Reject) করা হয়েছে।",
    });
  } catch (err) {
    console.error("Reject registration error:", err);
    return NextResponse.json(
      { success: false, error: "বাতিল করতে সমস্যা হয়েছে।" },
      { status: 500 }
    );
  }
}
