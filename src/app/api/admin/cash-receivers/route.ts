import { NextRequest, NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

const createSchema = z.object({
  name: z.string().trim().min(2, "নাম লিখুন").max(150),
  designation: z.string().trim().max(150).optional().default(""),
  phone: z.string().trim().max(32).optional().default(""),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশ।" },
      { status: 401 }
    );
  }

  const db = getDb();
  const receivers = await db
    .select()
    .from(schema.cashReceivers)
    .orderBy(asc(schema.cashReceivers.createdAt));

  return NextResponse.json({ success: true, receivers });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশ।" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message || "সঠিক তথ্য দিন।",
        },
        { status: 400 }
      );
    }

    const db = getDb();
    const [created] = await db
      .insert(schema.cashReceivers)
      .values({
        name: parsed.data.name,
        designation: parsed.data.designation || null,
        phone: parsed.data.phone || null,
      })
      .returning();

    return NextResponse.json(
      { success: true, receiver: created },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create cash receiver error:", err);
    return NextResponse.json(
      { success: false, error: "ক্যাশ রিসিভার যোগ করা যায়নি।" },
      { status: 500 }
    );
  }
}
