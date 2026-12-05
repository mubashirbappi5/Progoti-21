import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getAdminSession } from "@/lib/auth";
import { sendInvitationConfirmationEmail } from "@/lib/mail";

export async function POST(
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
    const db = getDb();

    const rows = await db
      .select()
      .from(schema.reunionRegistrations)
      .where(eq(schema.reunionRegistrations.id, id))
      .limit(1);

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "রেজিস্ট্রেশন পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    const reg = rows[0];
    const origin =
      process.env.NEXT_PUBLIC_SITE_URL ||
      req.nextUrl.origin ||
      "https://progoti-21.vercel.app";
    const invitationUrl = `${origin}/invitation/${reg.registrationCode}`;

    // Mark approved
    const now = new Date();
    await db
      .update(schema.reunionRegistrations)
      .set({
        status: "approved",
        approvedAt: now,
        updatedAt: now,
      })
      .where(eq(schema.reunionRegistrations.id, id));

    // Send email with embedded QR code & participant photo
    let emailResult: { sent: boolean; reason?: string } = { sent: false };
    try {
      emailResult = await sendInvitationConfirmationEmail({
        to: reg.email,
        fullName: reg.fullName,
        mobileNumber: reg.mobileNumber,
        tshirtSize: reg.tshirtSize,
        registrationCode: reg.registrationCode,
        paymentProvider: reg.paymentProvider,
        transactionId: reg.transactionId,
        photoDataUrl: reg.photoDataUrl,
        invitationUrl,
      });

      if (emailResult.sent) {
        await db
          .update(schema.reunionRegistrations)
          .set({ emailSent: true, updatedAt: new Date() })
          .where(eq(schema.reunionRegistrations.id, id));
      }
    } catch (mailErr) {
      console.error("Failed sending confirmation email:", mailErr);
      emailResult = { sent: false, reason: "SMTP_SEND_FAILED" };
    }

    return NextResponse.json({
      success: true,
      emailSent: emailResult.sent,
      emailReason: emailResult.reason,
      invitationUrl,
      message: emailResult.sent
        ? "অনুমোদিত হয়েছে এবং আমন্ত্রণপত্র ইমেইলে পাঠানো হয়েছে!"
        : "পেমেন্ট অনুমোদিত হয়েছে এবং আমন্ত্রণপত্র তৈরি হয়েছে।",
    });
  } catch (err) {
    console.error("Approve registration error:", err);
    return NextResponse.json(
      { success: false, error: "অনুমোদন প্রক্রিয়ায় ত্রুটি হয়েছে।" },
      { status: 500 }
    );
  }
}
