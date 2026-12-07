"use client";

import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_START = "2024-08-24T00:00:00+06:00";
const DEFAULT_END = "2027-08-24T00:00:00+06:00";

function toBanglaDigits(num: number | string): string {
  const map: Record<string, string> = {
    "0": "০",
    "1": "১",
    "2": "২",
    "3": "৩",
    "4": "৪",
    "5": "৫",
    "6": "৬",
    "7": "৭",
    "8": "৮",
    "9": "৯",
  };
  return String(num).replace(/[0-9]/g, (d) => map[d] || d);
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  progressPercent: number;
  expired: boolean;
}

function calcTimeLeft(startIso: string, endIso: string): TimeLeft {
  const startMs = new Date(startIso).getTime();
  const endMs = new Date(endIso).getTime();
  const now = Date.now();
  const diff = endMs - now;
  const total = Math.max(endMs - startMs, 1);
  const elapsed = Math.min(Math.max(now - startMs, 0), total);
  const progressPercent = Math.round((elapsed / total) * 100);

  if (diff <= 0 || isNaN(diff)) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      progressPercent: 100,
      expired: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, progressPercent, expired: false };
}

export default function TermCountdown({
  termStart = DEFAULT_START,
  termEnd = DEFAULT_END,
}: {
  termStart?: string;
  termEnd?: string;
}) {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calcTimeLeft(termStart, termEnd));
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft(termStart, termEnd));
    }, 1000);
    return () => clearInterval(timer);
  }, [termStart, termEnd]);

  const fmt = (n: number, pad = 2) => {
    const str = String(n).padStart(pad, "0");
    return isBn ? toBanglaDigits(str) : str;
  };

  if (!timeLeft) {
    return (
      <div className="mt-5 max-w-xl mx-auto h-28 rounded-2xl bg-white border border-amber-200 shadow-sm animate-pulse" />
    );
  }

  const blocks = [
    { label: isBn ? "দিন" : "Days", value: fmt(timeLeft.days, 1) },
    { label: isBn ? "ঘণ্টা" : "Hours", value: fmt(timeLeft.hours) },
    { label: isBn ? "মিনিট" : "Minutes", value: fmt(timeLeft.minutes) },
    { label: isBn ? "সেকেন্ড" : "Seconds", value: fmt(timeLeft.seconds) },
  ];

  return (
    <div className="mt-5 max-w-xl mx-auto bg-white border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700 mb-3">
        <span className="inline-flex items-center gap-1.5 text-amber-800">
          <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          <span>
            {timeLeft.expired
              ? isBn
                ? "প্যানেলের মেয়াদ পূর্ণ হয়েছে"
                : "Panel Term Completed"
              : isBn
              ? "মেয়াদকালের লাইভ কাউন্টডাউন"
              : "Live Term Countdown"}
          </span>
        </span>
        <span className="text-[11px] text-slate-500 font-semibold">
          {isBn
            ? `${toBanglaDigits(timeLeft.progressPercent)}% অতিক্রান্ত`
            : `${timeLeft.progressPercent}% Elapsed`}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {blocks.map((b) => (
          <div
            key={b.label}
            className="rounded-xl bg-amber-50/70 border border-amber-200/80 py-2.5 px-1.5 text-center"
          >
            <p className="text-xl sm:text-2xl font-bold text-slate-900 font-mono leading-none">
              {b.value}
            </p>
            <p className="text-[11px] font-semibold text-amber-900 mt-1.5">
              {b.label}
            </p>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-3.5 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-amber-500 rounded-full transition-all duration-500"
          style={{ width: `${Math.max(timeLeft.progressPercent, 2)}%` }}
        />
      </div>
    </div>
  );
}
