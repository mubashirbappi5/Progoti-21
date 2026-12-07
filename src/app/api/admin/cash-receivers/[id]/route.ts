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
      .delete(schema.cashReceivers)
      .where(eq(schema.cashReceivers.id, id));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete cash receiver error:", err);
    return NextResponse.json(
      { success: false, error: "মুছে ফেলা যায়নি।" },
      { status: 500 }
    );
  }
}
