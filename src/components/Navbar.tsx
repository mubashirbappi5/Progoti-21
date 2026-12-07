"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Sparkles,
  Award,
  Image as ImageIcon,
  Mail,
  Ticket,
  Menu,
  X,
  Globe,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const t = getCopy(lang);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/about", label: t.nav.about, icon: Users },
    { href: "/activities", label: t.nav.activities, icon: Sparkles },
    { href: "/leadership", label: t.nav.leadership, icon: Award },
    { href: "/gallery", label: t.nav.gallery, icon: ImageIcon },
    { href: "/reunion", label: t.nav.reunion, icon: Ticket },
    { href: "/contact", label: t.nav.contact, icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
        >
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-slate-200 bg-white p-0.5 shadow-sm shrink-0 group-hover:border-amber-400 transition-colors">
            <Image
              src="/images/logo.jpg"
              alt="Progoti 21 Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="flex flex-col">
            <span className="font-bold text-lg sm:text-2xl tracking-wide text-slate-900 group-hover:text-amber-600 transition-colors flex items-center gap-1">
              {t.brand.progoti}{" "}
              <span className="text-amber-500">{t.brand.num}</span>
            </span>
            <span className="hidden sm:block text-[11px] text-slate-500 font-medium -mt-0.5 truncate max-w-[240px] lg:max-w-none">
              {t.brand.school}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <nav className="flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-amber-500/15 text-amber-800 border border-amber-500/30 font-semibold shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-amber-600" : "text-slate-400"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher Pill */}
          <div className="pl-2 ml-1 border-l border-slate-200">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-amber-50 text-slate-800 border border-slate-200 hover:border-amber-300 transition-all whitespace-nowrap"
              title="Switch Language (বাংলা / English)"
            >
              <Globe className="w-3.5 h-3.5 text-amber-600" />
              <span className={lang === "bn" ? "text-amber-700" : "text-slate-400"}>
                বাং
              </span>
              <span className="text-slate-300">|</span>
              <span className={lang === "en" ? "text-amber-700" : "text-slate-400"}>
                EN
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Controls (Reunion 2027 Button + Menu Toggle) */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <Link
            href="/reunion"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm whitespace-nowrap transition-colors"
          >
            <Ticket className="w-3.5 h-3.5 shrink-0" />
            <span>{t.nav.reunion}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          {navLinks
            .filter((item) => item.href !== "/reunion")
            .map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-amber-500/15 text-amber-800 border border-amber-500/30 font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-amber-600" : "text-slate-400"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}

          {/* Language Switcher inside Mobile Drawer */}
          <div className="pt-2 mt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                toggleLang();
                setMobileOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold bg-slate-50 hover:bg-amber-50 text-slate-800 border border-slate-200 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-600" />
                <span>{lang === "bn" ? "ভাষা পরিবর্তন (English)" : "Switch Language (বাংলা)"}</span>
              </span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-white border border-slate-200 text-amber-700">
                {lang === "bn" ? "EN" : "বাং"}
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
