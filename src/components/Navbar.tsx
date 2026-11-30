"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Image as ImageIcon, Users, Sparkles, Mail } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0 transition-transform duration-200 hover:scale-[1.01]"
        >
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-slate-300 bg-white p-0.5 shadow-sm shrink-0">
            <Image
              src="/images/logo.jpg"
              alt="প্রগতি ২১ লোগো"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Brand text - Hidden on mobile to prevent wrapping */}
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-xl sm:text-2xl tracking-wide text-slate-900 group-hover:text-amber-600 transition-colors flex items-center gap-1.5">
              প্রগতি <span className="text-amber-500">২১</span>
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium -mt-0.5 truncate max-w-[180px] sm:max-w-none">
              শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                pathname === "/"
                  ? "text-amber-700 bg-amber-500/10 border border-amber-500/20 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              হোম
            </Link>

            <Link
              href="/#about"
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 whitespace-nowrap transition-colors"
            >
              <Users className="hidden md:block w-4 h-4 text-amber-500 shrink-0" />
              <span>পরিচিতি</span>
            </Link>

            <Link
              href="/#activities"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 whitespace-nowrap transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>কার্যক্রম</span>
            </Link>

            <Link
              href="/#gallery"
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold bg-amber-500/15 text-amber-800 border border-amber-500/30 hover:bg-amber-500/25 whitespace-nowrap shrink-0 transition-all"
            >
              <ImageIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 shrink-0" />
              <span>স্মৃতি অ্যালবাম</span>
            </Link>

            <Link
              href="/#contact"
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 whitespace-nowrap shrink-0 transition-colors"
              title="যোগাযোগ"
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 shrink-0" />
              <span className="hidden md:inline">যোগাযোগ</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
