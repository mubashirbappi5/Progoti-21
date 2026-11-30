"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Award,
  CheckCircle2,
  Users,
  Heart,
  Sparkles,
  ArrowRight,
  School,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = getCopy(lang);
  const a = t.about;

  const valueIcons = [Users, Heart, Sparkles];

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white via-amber-50/30 to-white border-b border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-3">
            <BookOpen className="w-3.5 h-3.5 text-amber-600" />
            <span>{a.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {a.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {a.subtitle}
          </p>
        </div>
      </section>

      {/* Main Story & Batch Facts */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Story */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
            <div className="relative h-56 sm:h-64 w-full rounded-2xl overflow-hidden border border-slate-200">
              <Image
                src="/images/gallery/batch-group-1.jpg"
                alt="Progoti 21 Full Batch"
                fill
                className="object-cover"
                priority
              />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              {a.storyTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {a.storyP1}
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {a.storyP2}
            </p>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {a.points.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Batch Profile Card + School Gate */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {a.factsTitle}
                  </h3>
                  <p className="text-xs text-slate-500">{a.factsSub}</p>
                </div>
              </div>

              <div className="space-y-3">
                {a.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2.5 border-b border-slate-100 last:border-0"
                  >
                    <span className="text-xs text-slate-500 font-medium">
                      {fact.label}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* School Gate Card */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="relative h-48 w-full">
                <Image
                  src="/images/gallery/school-gate.jpg"
                  alt={t.brand.school}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <School className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{t.brand.schoolEst}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-200">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {a.valuesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {a.values.map((val, idx) => {
            const Icon = valueIcons[idx];
            return (
              <div
                key={val.title}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-amber-300 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/activities"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm transition-colors"
          >
            <span>{t.nav.activities}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
