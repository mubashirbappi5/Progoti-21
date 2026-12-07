import React from "react";
import Image from "next/image";
import Link from "next/link";
import { eq } from "drizzle-orm";
import {
  Clock,
  School,
  Shirt,
  ArrowLeft,
  QrCode,
  Heart,
  MapPin,
  Sparkles,
} from "lucide-react";
import { getDb, schema } from "@/db";
import { generateQrCodeDataUrl } from "@/lib/mail";
import PrintButton from "@/components/PrintButton";

export const dynamic = "force-dynamic";

export default async function InvitationPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const upperCode = decodeURIComponent(code).toUpperCase();
  const db = getDb();

  const rows = await db
    .select()
    .from(schema.reunionRegistrations)
    .where(eq(schema.reunionRegistrations.registrationCode, upperCode))
    .limit(1);

  if (rows.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 bg-slate-50">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">
            আমন্ত্রণপত্র পাওয়া যায়নি
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            প্রদত্ত রেজিস্ট্রেশন কোড ({upperCode}) সঠিক নয়। অনুগ্রহ করে কোডটি যাচাই করুন।
          </p>
          <Link
            href="/reunion"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-amber-500 text-slate-950"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>রেজিস্ট্রেশন পেজে ফিরে যান</span>
          </Link>
        </div>
      </div>
    );
  }

  const reg = rows[0];

  if (reg.status !== "approved") {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 bg-slate-50">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Clock className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            আমন্ত্রণপত্র প্রক্রিয়াধীন রয়েছে
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            প্রিয় <strong>{reg.fullName}</strong>, আপনার রেজিস্ট্রেশন কোড{" "}
            <span className="font-mono font-bold text-amber-800">
              {reg.registrationCode}
            </span>{" "}
            বর্তমানে যাচাইয়ের অপেক্ষায় রয়েছে। অ্যাডমিন অনুমোদন করলে আপনার অফিসিয়াল আমন্ত্রণপত্র ও QR কোড সক্রিয় হবে।
          </p>
          <Link
            href="/reunion"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ফিরে যান</span>
          </Link>
        </div>
      </div>
    );
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://progoti-21.vercel.app";
  const verifyUrl = `${siteUrl}/invitation/${reg.registrationCode}`;
  const qrDataUrl = await generateQrCodeDataUrl(verifyUrl);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-[85vh] flex flex-col items-center justify-center">
      {/* Top Action Bar (hidden on print) */}
      <div className="print:hidden max-w-xl w-full flex items-center justify-between gap-3 mb-5">
        <Link
          href="/reunion"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>পুনর্মিলনী পেজে ফিরে যান</span>
        </Link>
        <PrintButton label="আমন্ত্রণপত্র প্রিন্ট / PDF সেভ" />
      </div>

      {/* Official Invitation Card */}
      <div className="max-w-xl w-full bg-white border-2 border-amber-400 rounded-3xl overflow-hidden shadow-xl print:shadow-none">
        {/* Card Header Banner */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 text-center relative border-b-4 border-amber-400">
          <div className="flex items-center justify-center mb-3">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-white p-1 border-2 border-amber-400/70 shadow-md">
              <Image
                src="/images/logo.jpg"
                alt="Progoti 21 Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-amber-400 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>আন্তরিক আমন্ত্রণ • OFFICIAL INVITATION</span>
            <Sparkles className="w-3.5 h-3.5" />
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-2">
            প্রগতি ২১ – ঈদ-উল-ফিতর পুনর্মিলনী ২০২৭
          </h1>
          <p className="text-xs text-slate-300 mt-1.5 flex items-center justify-center gap-1.5">
            <School className="w-3.5 h-3.5 text-amber-400" />
            <span>শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন • এসএসসি ব্যাচ ২০২১</span>
          </p>
        </div>

        {/* Welcome Message Banner */}
        <div className="bg-gradient-to-b from-amber-50/90 to-white px-6 sm:px-8 pt-6 pb-4 text-center border-b border-amber-100">
          <p className="text-sm sm:text-base font-semibold text-amber-950 leading-relaxed">
            &ldquo;প্রিয় <span className="text-amber-700 font-bold">{reg.fullName}</span>, সোনালী শৈশবের সেই চিরচেনা আড্ডা, হাসি আর অটুট বন্ধুত্বের টানে প্রগতি ২১-এর পুনর্মিলনী ২০২৭-এ আপনাকে জানাই সাদর আমন্ত্রণ! আপনার উপস্থিতিই আমাদের এই মিলনমেলাকে করবে আরও প্রাণবন্ত ও স্মরণীয়।&rdquo;
          </p>
        </div>

        {/* Guest Photo Frame & Details */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-200">
            {/* Participant Photo Frame */}
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-4 border-amber-300 shadow-md shrink-0 bg-slate-100">
              <img
                src={reg.photoDataUrl}
                alt={reg.fullName}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Guest Info */}
            <div className="flex-1 text-center sm:text-left space-y-2">
              <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-900 border border-amber-500/30">
                সম্মানিত অতিথি • INVITED GUEST
              </span>
              <h2 className="text-2xl font-bold text-slate-900">
                {reg.fullName}
              </h2>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs text-slate-700 pt-1">
                <span className="font-mono font-bold bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
                  Pass ID: {reg.registrationCode}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-amber-900 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                  <Shirt className="w-3.5 h-3.5 text-amber-600" />
                  T-Shirt: {reg.tshirtSize}
                </span>
              </div>
            </div>
          </div>

          {/* Venue, Welcome Note & QR Code */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-7 space-y-3 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[11px]">
                      অনুষ্ঠানস্থল:
                    </span>
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">
                      শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন প্রাঙ্গণ
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200/80 text-slate-600 leading-relaxed">
                  অনুষ্ঠানের দিন প্রবেশপথে এবং আপনার কাস্টমাইজড গিফট বক্স সংগ্রহের সময় এই আমন্ত্রণপত্র ও QR কোডটি সাথে রাখুন।
                </div>
              </div>

              <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
                <span>আন্তরিক শুভেচ্ছায় — প্রগতি ২১ পরিবার</span>
              </p>
            </div>

            {/* QR Code Box */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200">
              <img
                src={qrDataUrl}
                alt={`QR Code for ${reg.registrationCode}`}
                className="w-36 h-36 rounded-xl bg-white p-1.5 border border-slate-200 shadow-sm"
              />
              <span className="mt-2 text-[10px] font-bold text-amber-900 flex items-center gap-1 uppercase tracking-wider">
                <QrCode className="w-3 h-3" />
                Entry Pass QR
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
