import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";

const itemSchema = z.object({
  accountNumber: z.string().trim().min(5, "সঠিক নম্বর দিন").max(64),
  accountType: z.string().trim().min(2).max(64).default("Send Money"),
});

const updateSchema = z.object({
  bKash: itemSchema,
  Nagad: itemSchema,
  Rocket: itemSchema,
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
  const rows = await db.select().from(schema.paymentSettings);

  const numbers: Record<string, { accountNumber: string; accountType: string }> = {
    bKash: { accountNumber: "01700-000000", accountType: "Send Money" },
    Nagad: { accountNumber: "01800-000000", accountType: "Send Money" },
    Rocket: { accountNumber: "01900-000000", accountType: "Send Money" },
  };

  for (const row of rows) {
    numbers[row.provider] = {
      accountNumber: row.accountNumber,
      accountType: row.accountType,
    };
  }

  return NextResponse.json({ success: true, numbers });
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
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "অনুগ্রহ করে সকল পেমেন্ট নম্বর সঠিকভাবে লিখুন।" },
        { status: 400 }
      );
    }

    const db = getDb();
    const providers = ["bKash", "Nagad", "Rocket"] as const;

    for (const provider of providers) {
      const val = parsed.data[provider];
      await db
        .insert(schema.paymentSettings)
        .values({
          provider,
          accountNumber: val.accountNumber,
          accountType: val.accountType,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: schema.paymentSettings.provider,
          set: {
            accountNumber: val.accountNumber,
            accountType: val.accountType,
            updatedAt: new Date(),
          },
        });
    }

    return NextResponse.json({
      success: true,
      message: "পেমেন্ট নম্বরসমূহ সফলভাবে আপডেট করা হয়েছে!",
    });
  } catch (err) {
    console.error("Update payment numbers error:", err);
    return NextResponse.json(
      { success: false, error: "পেমেন্ট নম্বর সেভ করা যায়নি।" },
      { status: 500 }
    );
  }
}
