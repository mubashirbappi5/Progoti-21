import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

const DEFAULT_SETTINGS = {
  termStart: "2024-08-24T00:00:00+06:00",
  termEnd: "2027-08-24T00:00:00+06:00",
};

const settingsSchema = z.object({
  termStart: z.string().trim().min(8),
  termEnd: z.string().trim().min(8),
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
  const rows = await db
    .select()
    .from(schema.leadershipSettings)
    .where(eq(schema.leadershipSettings.id, "default"))
    .limit(1);

  return NextResponse.json({
    success: true,
    settings:
      rows.length > 0
        ? { termStart: rows[0].termStart, termEnd: rows[0].termEnd }
        : DEFAULT_SETTINGS,
  });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশ।" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "সঠিক তারিখ ও সময় দিন।" },
        { status: 400 }
      );
    }

    const startMs = new Date(parsed.data.termStart).getTime();
    const endMs = new Date(parsed.data.termEnd).getTime();
    if (isNaN(startMs) || isNaN(endMs) || endMs <= startMs) {
      return NextResponse.json(
        {
          success: false,
          error: "শেষ হওয়ার তারিখ অবশ্যই শুরু হওয়ার তারিখের পর হতে হবে।",
        },
        { status: 400 }
      );
    }

    const db = getDb();
    await db
      .insert(schema.leadershipSettings)
      .values({
        id: "default",
        termStart: parsed.data.termStart,
        termEnd: parsed.data.termEnd,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: schema.leadershipSettings.id,
        set: {
          termStart: parsed.data.termStart,
          termEnd: parsed.data.termEnd,
          updatedAt: new Date(),
        },
      });

    return NextResponse.json({
      success: true,
      message: "কাউন্টডাউন ও শুরুর সময় সফলভাবে আপডেট করা হয়েছে!",
    });
  } catch (err) {
    console.error("Update leadership settings error:", err);
    return NextResponse.json(
      { success: false, error: "সেটিংস সংরক্ষণ করা যায়নি।" },
      { status: 500 }
    );
  }
}
