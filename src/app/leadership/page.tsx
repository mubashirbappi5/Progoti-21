"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, ShieldCheck, Users, CalendarClock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function LeadershipPage() {
  const { lang } = useLanguage();
  const l = getCopy(lang).leadership;
  const [activeTab, setActiveTab] = useState<"coordinator" | "advisor">(
    "coordinator"
  );

  const members =
    activeTab === "coordinator" ? l.coordinators : l.advisors;
  const panelTag =
    activeTab === "coordinator" ? l.panelTagCoordinator : l.panelTagAdvisor;
  const panelDesc =
    activeTab === "coordinator" ? l.coordinatorDesc : l.advisorDesc;

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white via-amber-50/30 to-white border-b border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-3">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>{l.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {l.title}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {l.subtitle}
          </p>

          {/* 3-Year Tenure Highlight Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-white border border-amber-300 shadow-sm text-xs sm:text-sm font-bold text-slate-800">
            <CalendarClock className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-amber-800">{l.termBadge}</span>
          </div>
        </div>
      </section>

      {/* Tabs + Member Cards */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* 2-Tab Switcher */}
        <div className="flex flex-col items-center text-center mb-10">
          <div
            role="tablist"
            aria-label={l.badge}
            className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "coordinator"}
              onClick={() => setActiveTab("coordinator")}
              className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm transition-all ${
                activeTab === "coordinator"
                  ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-semibold"
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>{l.tabCoordinator}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  activeTab === "coordinator"
                    ? "bg-slate-950/15 text-slate-950"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {l.coordinators.length}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "advisor"}
              onClick={() => setActiveTab("advisor")}
              className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm transition-all ${
                activeTab === "advisor"
                  ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-semibold"
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{l.tabAdvisor}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  activeTab === "advisor"
                    ? "bg-slate-950/15 text-slate-950"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {l.advisors.length}
              </span>
            </button>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
            {panelDesc}
          </p>
        </div>

        {/* Member Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member, index) => (
            <div
              key={`${activeTab}-${index}-${member.name}`}
              className="group bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-amber-300 transition-all duration-300 flex flex-col items-center text-center"
            >
              {/* Photo Frame */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-amber-200 bg-slate-50 shadow-sm mb-5 group-hover:border-amber-400 transition-colors">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name */}
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                {member.name}
              </h2>

              {/* Role Pill */}
              <span className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-800 border border-amber-500/20">
                {member.role}
              </span>

              {/* Panel & 3-Year Tenure Footer */}
              <div className="mt-5 pt-4 w-full border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <CalendarClock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{panelTag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
