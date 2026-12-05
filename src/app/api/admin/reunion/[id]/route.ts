import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

export async function DELETE(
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
      .delete(schema.reunionRegistrations)
      .where(eq(schema.reunionRegistrations.id, id));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete registration error:", err);
    return NextResponse.json(
      { success: false, error: "মুছে ফেলতে সমস্যা হয়েছে।" },
      { status: 500 }
    );
  }
}
