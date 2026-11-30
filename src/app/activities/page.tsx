"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Heart,
  Users,
  Camera,
  Sparkles,
  ArrowRight,
  Clock,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function ActivitiesPage() {
  const { lang } = useLanguage();
  const t = getCopy(lang);
  const act = t.activities;

  const icons = [Calendar, Heart, Users, Camera];

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white via-amber-50/30 to-white border-b border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{act.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {act.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {act.subtitle}
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {act.items.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-amber-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-700 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                      {item.tag}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Timeline & Batch Photo Banner */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-6 h-6 text-amber-500" />
              <span>{act.timelineTitle}</span>
            </h2>

            <div className="space-y-4">
              {act.timeline.map((step) => (
                <div
                  key={step.year}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <span className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 shrink-0 self-start sm:self-center">
                    {step.year}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-md">
              <div className="relative h-64 sm:h-72 w-full">
                <Image
                  src="/images/gallery/batch-21-formation.jpg"
                  alt="Progoti 21 Formation"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {t.brand.full}
                  </h4>
                  <p className="text-xs text-slate-500">{t.brand.school}</p>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors shrink-0"
                >
                  <span>{t.nav.gallery}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
