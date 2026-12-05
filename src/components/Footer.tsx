"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function Footer() {
  const { lang } = useLanguage();
  const t = getCopy(lang);

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-slate-200 bg-white p-0.5 shadow-sm">
              <Image
                src="/images/logo.jpg"
                alt="Progoti 21 Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="font-bold text-slate-900 text-base tracking-wide">
              {t.brand.progoti}{" "}
              <span className="text-amber-500">{t.brand.num}</span>
            </span>
            <span className="text-xs bg-amber-500/10 text-amber-800 px-2.5 py-0.5 rounded-full border border-amber-500/20 font-medium">
              {t.brand.sscBatch}
            </span>
          </div>
          <p className="text-xs text-amber-800 font-semibold mb-1">
            {t.brand.schoolEst}
          </p>
          <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
            {t.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs text-slate-600 font-medium">
          <Link href="/" className="hover:text-amber-600 transition-colors">
            {t.nav.home}
          </Link>
          <Link href="/about" className="hover:text-amber-600 transition-colors">
            {t.nav.about}
          </Link>
          <Link href="/activities" className="hover:text-amber-600 transition-colors">
            {t.nav.activities}
          </Link>
          <Link href="/leadership" className="hover:text-amber-600 transition-colors">
            {t.nav.leadership}
          </Link>
          <Link href="/gallery" className="hover:text-amber-600 transition-colors">
            {t.nav.gallery}
          </Link>
          <Link href="/reunion" className="hover:text-amber-600 transition-colors font-bold text-amber-700">
            {t.nav.reunion}
          </Link>
          <Link href="/admin/reunion" className="hover:text-amber-600 transition-colors">
            Admin
          </Link>
          <Link
            href="/contact"
            className="hover:text-amber-600 transition-colors flex items-center gap-1"
          >
            {t.nav.contact} <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="text-center md:text-right text-xs text-slate-500">
          <p className="flex items-center justify-center md:justify-end gap-1 font-medium text-slate-700">
            {t.footer.love}{" "}
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />{" "}
            {t.footer.family}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            {t.footer.copyright}
          </p>
          <p className="text-xs text-slate-600 mt-1.5 font-medium">
            {t.footer.developedBy}{" "}
            <a
              href="https://www.mubashirbappi.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-amber-700 hover:text-amber-800 hover:underline underline-offset-2 transition-colors"
            >
              Mubashir Bappi
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
