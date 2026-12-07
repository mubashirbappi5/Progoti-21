"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Sparkles, ArrowRight, Gift, UtensilsCrossed, Trophy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ReunionPopup() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem("progoti_reunion_popup_seen");
      if (!seen) {
        const timer = setTimeout(() => {
          setOpen(true);
        }, 450);
        return () => clearTimeout(timer);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem("progoti_reunion_popup_seen", "1");
    } catch {
      // ignore
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="relative max-w-lg w-full bg-white border-2 border-amber-400 rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/90 hover:bg-slate-100 text-slate-600 hover:text-slate-900 shadow-sm border border-slate-200 transition-colors"
          aria-label="Close popup"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Banner */}
        <div className="bg-slate-900 text-white px-6 py-6 text-center border-b-4 border-amber-400">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white p-1 border border-amber-300 mx-auto mb-2.5 shadow">
            <Image
              src="/images/logo.jpg"
              alt="Progoti 21"
              fill
              className="object-contain"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-slate-950 mb-2">
            <Sparkles className="w-3 h-3" />
            <span>{isBn ? "রেজিস্ট্রেশন চলছে!" : "Registration Open!"}</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-bold leading-snug">
            {isBn
              ? "প্রগতি ২১ – ঈদ-উল-ফিতর পুনর্মিলনী ২০২৭"
              : "Progoti 21 – Eid-ul-Fitr Reunion 2027"}
          </h2>
        </div>

        {/* Body */}
        <div className="p-6 text-center space-y-5">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {isBn
              ? "সকল বন্ধুদের নিয়ে আবার একসাথে মেতে উঠতে এখনই আপনার আসন নিশ্চিত করুন এবং পছন্দের টি-শার্ট সাইজ নির্বাচন করুন!"
              : "Reconnect with all batchmates! Confirm your spot now and select your preferred T-shirt size for the grand reunion."}
          </p>

          <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold text-slate-700">
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 flex flex-col items-center gap-1">
              <Gift className="w-4 h-4 text-amber-600" />
              <span>{isBn ? "গিফট বক্স" : "Gift Box"}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 flex flex-col items-center gap-1">
              <UtensilsCrossed className="w-4 h-4 text-amber-600" />
              <span>{isBn ? "লাঞ্চ ও নাস্তা" : "Lunch & Snacks"}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 flex flex-col items-center gap-1">
              <Trophy className="w-4 h-4 text-amber-600" />
              <span>{isBn ? "র‍্যাফেল ড্র" : "Raffle Draw"}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
            <Link
              href="/reunion"
              onClick={handleClose}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20 transition-all"
            >
              <span>
                {isBn ? "এখনই রেজিস্ট্রেশন করুন" : "Register Now"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              {isBn ? "পরে দেখবো" : "Later"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
