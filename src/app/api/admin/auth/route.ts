import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  verifyAdminCredentials,
  createSessionToken,
  setAdminSessionCookie,
  clearAdminSessionCookie,
  getAdminSession,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, email: session.email });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "সঠিক ইমেইল ও পাসওয়ার্ড দিন।" },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    const valid = await verifyAdminCredentials(email, password);

    if (!valid) {
      return NextResponse.json(
        { success: false, error: "ভুল অ্যাডমিন ইমেইল অথবা পাসওয়ার্ড।" },
        { status: 401 }
      );
    }

    const token = await createSessionToken(email);
    await setAdminSessionCookie(token);

    return NextResponse.json({
      success: true,
      message: "সফলভাবে লগইন হয়েছে।",
    });
  } catch (err) {
    console.error("Admin auth error:", err);
    return NextResponse.json(
      { success: false, error: "সার্ভার ত্রুটি হয়েছে।" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ success: true });
}
