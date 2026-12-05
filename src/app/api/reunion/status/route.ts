import { NextRequest, NextResponse } from "next/server";
import { eq, or } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { normalizeBdPhone } from "@/lib/reunion-validations";

export async function GET(req: NextRequest) {
  try {
    const query = req.nextUrl.searchParams.get("q")?.trim() || "";
    if (!query) {
      return NextResponse.json(
        { success: false, error: "মোবাইল নম্বর বা রেজিস্ট্রেশন কোড দিন।" },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeBdPhone(query);
    const upperCode = query.toUpperCase();

    const db = getDb();
    const rows = await db
      .select({
        registrationCode: schema.reunionRegistrations.registrationCode,
        fullName: schema.reunionRegistrations.fullName,
        tshirtSize: schema.reunionRegistrations.tshirtSize,
        paymentProvider: schema.reunionRegistrations.paymentProvider,
        paymentAmount: schema.reunionRegistrations.paymentAmount,
        status: schema.reunionRegistrations.status,
        approvedAt: schema.reunionRegistrations.approvedAt,
        createdAt: schema.reunionRegistrations.createdAt,
      })
      .from(schema.reunionRegistrations)
      .where(
        or(
          eq(schema.reunionRegistrations.mobileNumber, normalizedPhone),
          eq(schema.reunionRegistrations.registrationCode, upperCode)
        )
      )
      .limit(1);

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, found: false, error: "কোনো রেজিস্ট্রেশন পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      found: true,
      registration: rows[0],
    });
  } catch (err) {
    console.error("Status check error:", err);
    return NextResponse.json(
      { success: false, error: "তথ্য যাচাই করতে সমস্যা হয়েছে।" },
      { status: 500 }
    );
  }
}
