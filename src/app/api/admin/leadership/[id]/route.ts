import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

const updateSchema = z.object({
  name: z.string().trim().min(2).max(150).optional(),
  designation: z.string().trim().min(2).max(180).optional(),
  panel: z.enum(["coordinator", "advisor"]).optional(),
  level: z.coerce.number().int().min(1).max(3).optional(),
  sortOrder: z.coerce.number().int().min(0).max(999).optional(),
});

export async function PATCH(
  req: NextRequest,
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
    const body = await req.json();
    const parsed = updateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "সঠিক তথ্য দিন।" },
        { status: 400 }
      );
    }

    const db = getDb();
    const [updated] = await db
      .update(schema.leadershipMembers)
      .set(parsed.data)
      .where(eq(schema.leadershipMembers.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "সদস্য পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, member: updated });
  } catch (err) {
    console.error("Update leadership member error:", err);
    return NextResponse.json(
      { success: false, error: "আপডেট করা যায়নি।" },
      { status: 500 }
    );
  }
}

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
      .delete(schema.leadershipMembers)
      .where(eq(schema.leadershipMembers.id, id));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete leadership member error:", err);
    return NextResponse.json(
      { success: false, error: "মুছে ফেলা যায়নি।" },
      { status: 500 }
    );
  }
}

