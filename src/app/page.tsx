"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Sparkles,
  ImageIcon,
  Mail,
  ArrowRight,
  School,
  MapPin,
  Heart,
} from "lucide-react";
import PhotoGallery from "@/components/PhotoGallery";
import ReunionPopup from "@/components/ReunionPopup";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function HomePage() {
  const { lang } = useLanguage();
  const t = getCopy(lang);
  const h = t.home;

  const cardIcons = [Users, Sparkles, ImageIcon, Mail];

  const heroStats =
    lang === "bn"
      ? [
          { num: "২০০৫", label: "বিদ্যালয় স্থাপিত" },
          { num: "২০২১", label: "এসএসসি ব্যাচ" },
          { num: "প্রগতি ২১", label: "একতা ও বন্ধুত্ব" },
        ]
      : [
          { num: "2005", label: "School Est." },
          { num: "2021", label: "SSC Batch" },
          { num: "Progoti 21", label: "Unity & Bond" },
        ];

  return (
    <div className="flex flex-col bg-slate-50">
      <ReunionPopup />
      {/* Split Editorial Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        {/* Subtle Warm Dot Grid & Soft Corner Tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#f59e0b1a_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-100/50 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Typography, CTAs & Stats */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/25 shadow-sm mb-5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <School className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{t.brand.batchBadge}</span>
              </div>

              <p className="text-amber-700 font-bold text-xs sm:text-sm tracking-widest uppercase mb-2.5">
                {h.eyebrow}
              </p>

              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.18]">
                {h.heading}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {h.description}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-all"
                >
                  <span>{h.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/gallery"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 shadow-sm transition-all"
                >
                  <ImageIcon className="w-4 h-4 text-amber-600" />
                  <span>{h.ctaSecondary}</span>
                </Link>
              </div>

              {/* Quick Batch Stats Strip */}
              <div className="mt-9 pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-lg sm:text-2xl font-bold text-slate-900">
                      {stat.num}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Eye-Catching Layered Photo Collage */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-gradient-to-br from-amber-100/70 via-amber-50/40 to-slate-100 p-3 sm:p-4 border border-amber-200/60 shadow-xl shadow-slate-200/60">
                {/* Main Campus Frame */}
                <div className="relative h-56 sm:h-72 w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/60 shadow-sm group">
                  <Image
                    src="/images/gallery/campus-wide.jpg"
                    alt={t.brand.school}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                  {/* Official Logo Emblem */}
                  <div className="absolute top-3 left-3 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/95 backdrop-blur-sm p-1 shadow-lg border border-slate-200">
                    <div className="relative w-full h-full">
                      <Image
                        src="/images/logo.jpg"
                        alt="Progoti 21 Logo"
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-slate-950 mb-1.5 shadow-sm">
                      <MapPin className="w-3 h-3" />
                      {h.campusTag}
                    </span>
                    <h2 className="text-base sm:text-xl font-bold tracking-tight">
                      {t.brand.school}
                    </h2>
                  </div>
                </div>

                {/* Bottom 2-Card Mini Collage */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">
                  <div className="relative h-32 sm:h-40 rounded-2xl overflow-hidden bg-slate-900 border border-white/60 shadow-sm group">
                    <Image
                      src="/images/gallery/school-gate.jpg"
                      alt={h.gateTitle}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                      <p className="text-[10px] sm:text-[11px] font-semibold text-amber-400 truncate">
                        {h.gateTag}
                      </p>
                      <h3 className="text-xs sm:text-sm font-bold truncate">
                        {h.gateTitle}
                      </h3>
                    </div>
                  </div>

                  <div className="relative h-32 sm:h-40 rounded-2xl overflow-hidden bg-slate-900 border border-white/60 shadow-sm group">
                    <Image
                      src="/images/gallery/batch-group-3.jpg"
                      alt={h.hangoutTitle}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                      <p className="text-[10px] sm:text-[11px] font-semibold text-amber-400 truncate">
                        {h.hangoutTag}
                      </p>
                      <h3 className="text-xs sm:text-sm font-bold truncate">
                        {h.hangoutTitle}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Multiple Pages Section */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 mb-2 border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{h.pillarsBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {h.pillarsTitle}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            {h.pillarsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {h.exploreCards.map((card, idx) => {
            const Icon = cardIcons[idx];
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-amber-400 transition-all duration-300"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-amber-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                  <span>{card.linkText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Photo Gallery Preview */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 mb-2 border border-amber-500/20">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{h.featuredGalleryBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {h.featuredGalleryTitle}
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white hover:bg-amber-50 text-amber-800 border border-amber-300 shadow-sm transition-colors self-start sm:self-auto"
          >
            <span>{h.featuredGalleryBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <PhotoGallery limit={3} showFilters={false} />
      </section>

      {/* Connect CTA Card */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-center">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-md">
          <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {h.ctaCardTitle}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            {h.ctaCardDesc}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base text-slate-950 bg-amber-500 hover:bg-amber-600 transition-colors shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>{h.ctaCardBtnPrimary}</span>
            </Link>

            <Link
              href="/activities"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>{h.ctaCardBtnSecondary}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
