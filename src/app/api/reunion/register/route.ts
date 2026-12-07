import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { eq, or } from "drizzle-orm";
import { getDb, schema } from "@/db";
import {
  normalizeBdPhone,
  reunionRegistrationSchema,
} from "@/lib/reunion-validations";

function generateRegistrationCode(): string {
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `P21-27-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = reunionRegistrationSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        {
          success: false,
          error: "অনুগ্রহ করে সকল তথ্য সঠিকভাবে পূরণ করুন।",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const db = getDb();
    const registrationCode = generateRegistrationCode();

    const isCash = data.paymentProvider === "Cash";
    const effectiveSender = isCash
      ? data.mobileNumber
      : normalizeBdPhone(data.senderNumber);
    const effectiveTrxId = isCash
      ? `CASH-${registrationCode}`
      : data.transactionId.trim();

    // Check duplicate mobile or transaction ID
    const existing = await db
      .select({
        id: schema.reunionRegistrations.id,
        mobileNumber: schema.reunionRegistrations.mobileNumber,
        transactionId: schema.reunionRegistrations.transactionId,
      })
      .from(schema.reunionRegistrations)
      .where(
        isCash
          ? eq(schema.reunionRegistrations.mobileNumber, data.mobileNumber)
          : or(
              eq(schema.reunionRegistrations.mobileNumber, data.mobileNumber),
              eq(schema.reunionRegistrations.transactionId, effectiveTrxId)
            )
      )
      .limit(1);

    if (existing.length > 0) {
      if (existing[0].mobileNumber === data.mobileNumber) {
        return NextResponse.json(
          {
            success: false,
            error: "এই মোবাইল নম্বর দিয়ে ইতিমধ্যেই রেজিস্ট্রেশন করা হয়েছে।",
            fieldErrors: {
              mobileNumber: "এই মোবাইল নম্বর দিয়ে ইতিমধ্যেই রেজিস্ট্রেশন রয়েছে।",
            },
          },
          { status: 409 }
        );
      }
      return NextResponse.json(
        {
          success: false,
          error: "এই ট্রানজেকশন আইডি (TrxID) ইতিমধ্যেই ব্যবহৃত হয়েছে।",
          fieldErrors: {
            transactionId: "এই ট্রানজেকশন আইডি ইতিমধ্যেই জমা দেওয়া হয়েছে।",
          },
        },
        { status: 409 }
      );
    }

    const [created] = await db
      .insert(schema.reunionRegistrations)
      .values({
        registrationCode,
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        mobileNumber: data.mobileNumber,
        tshirtSize: data.tshirtSize,
        photoDataUrl: data.photoDataUrl,
        paymentProvider: data.paymentProvider,
        paymentAmount: 500,
        transactionId: effectiveTrxId,
        senderNumber: effectiveSender,
        cashReceiver: isCash ? data.cashReceiver.trim() : null,
        status: "pending",
        emailSent: false,
      })
      .returning({
        id: schema.reunionRegistrations.id,
        registrationCode: schema.reunionRegistrations.registrationCode,
      });

    return NextResponse.json(
      {
        success: true,
        id: created.id,
        registrationCode: created.registrationCode,
        message: "আপনার রেজিস্ট্রেশন অনুরোধ সফলভাবে জমা হয়েছে!",
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Reunion registration error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "সার্ভারে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।",
      },
      { status: 500 }
    );
  }
}
