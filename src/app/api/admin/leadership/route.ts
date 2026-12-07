import { NextRequest, NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

const memberSchema = z.object({
  name: z.string().trim().min(2, "নাম লিখুন").max(150),
  designation: z.string().trim().min(2, "পদবি (Designation) লিখুন").max(180),
  panel: z.enum(["coordinator", "advisor"]),
  level: z.coerce.number().int().min(1).max(3).default(2),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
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
  const members = await db
    .select()
    .from(schema.leadershipMembers)
    .orderBy(
      asc(schema.leadershipMembers.panel),
      asc(schema.leadershipMembers.level),
      asc(schema.leadershipMembers.sortOrder),
      asc(schema.leadershipMembers.createdAt)
    );

  return NextResponse.json({ success: true, members });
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
    const parsed = memberSchema.safeParse(body);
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
      .insert(schema.leadershipMembers)
      .values(parsed.data)
      .returning();

    return NextResponse.json(
      { success: true, member: created },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create leadership member error:", err);
    return NextResponse.json(
      { success: false, error: "সদস্য যোগ করা যায়নি।" },
      { status: 500 }
    );
  }
}

