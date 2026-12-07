"use client";

import React, { useState, useEffect } from "react";
import { Award, ShieldCheck, Users, CalendarClock, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";
import TermCountdown from "@/components/TermCountdown";

interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  panel: "coordinator" | "advisor";
  level: number;
  sortOrder: number;
}

function TreeNodeCard({
  name,
  designation,
  isRoot = false,
}: {
  name: string;
  designation: string;
  isRoot?: boolean;
}) {
  return (
    <div
      className={`bg-white border rounded-2xl px-6 py-4 text-center shadow-sm hover:shadow-md transition-all min-w-[210px] max-w-[280px] w-full sm:w-auto ${
        isRoot
          ? "border-amber-400 border-t-4 border-t-amber-500 shadow-amber-500/10"
          : "border-slate-200 border-t-4 border-t-slate-800 hover:border-amber-300"
      }`}
    >
      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
        {name}
      </h3>
      <p className="text-xs sm:text-sm font-semibold text-amber-700 mt-1">
        {designation}
      </p>
    </div>
  );
}

export default function LeadershipPage() {
  const { lang } = useLanguage();
  const l = getCopy(lang).leadership;
  const [activeTab, setActiveTab] = useState<"coordinator" | "advisor">(
    "coordinator"
  );
  const [members, setMembers] = useState<LeadershipMember[]>([]);
  const [termSettings, setTermSettings] = useState({
    termStart: "2024-08-24T00:00:00+06:00",
    termEnd: "2027-08-24T00:00:00+06:00",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leadership", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.success && Array.isArray(data.members)) {
          setMembers(data.members);
        }
        if (data.success && data.termSettings) {
          setTermSettings(data.termSettings);
        }
      })
      .catch((err) => console.error("Failed loading leadership:", err))
      .finally(() => setLoading(false));
  }, []);

  const formatTermDate = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return iso;
    }
  };

  const dynamicTermLabel =
    lang === "bn"
      ? `প্যানেল মেয়াদকাল: ${formatTermDate(termSettings.termStart)} – ${formatTermDate(termSettings.termEnd)}`
      : `Panel Term: ${formatTermDate(termSettings.termStart)} – ${formatTermDate(termSettings.termEnd)}`;

  const panelMembers = members.filter((m) => m.panel === activeTab);
  const level1 = panelMembers.filter((m) => m.level === 1);
  const level2 = panelMembers.filter((m) => m.level === 2);
  const level3 = panelMembers.filter((m) => m.level >= 3);

  const coordinatorCount = members.filter((m) => m.panel === "coordinator").length;
  const advisorCount = members.filter((m) => m.panel === "advisor").length;

  const panelDesc =
    activeTab === "coordinator" ? l.coordinatorDesc : l.advisorDesc;

  return (
    <div className="flex flex-col bg-slate-50 min-h-[80vh]">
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

          {/* Dynamic Tenure Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-white border border-amber-300 shadow-sm text-xs sm:text-sm font-bold text-slate-800">
            <CalendarClock className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-amber-800">{dynamicTermLabel}</span>
          </div>

          {/* Live Countdown */}
          <TermCountdown
            termStart={termSettings.termStart}
            termEnd={termSettings.termEnd}
          />
        </div>
      </section>

      {/* Tabs + Structured Org Tree */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* 2-Tab Switcher */}
        <div className="flex flex-col items-center text-center mb-12">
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
                {coordinatorCount}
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
                {advisorCount}
              </span>
            </button>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
            {panelDesc}
          </p>
        </div>

        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-amber-500" />
          </div>
        ) : panelMembers.length === 0 ? (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
            {lang === "bn"
              ? "এই প্যানেলে এখনো কোনো সদস্য যোগ করা হয়নি।"
              : "No members added to this panel yet."}
          </div>
        ) : (
          /* Structured Org-Chart Tree */
          <div className="flex flex-col items-center">
            {/* LEVEL 1: Root Node(s) */}
            {level1.length > 0 && (
              <div className="flex flex-wrap justify-center gap-4 w-full">
                {level1.map((m) => (
                  <TreeNodeCard
                    key={m.id}
                    name={m.name}
                    designation={m.designation}
                    isRoot={true}
                  />
                ))}
              </div>
            )}

            {/* Connector from Level 1 to Level 2 */}
            {level1.length > 0 && (level2.length > 0 || level3.length > 0) && (
              <div className="flex flex-col items-center w-full">
                <div className="w-0.5 h-8 bg-amber-400" />
                {level2.length > 1 && (
                  <div className="hidden sm:block h-0.5 bg-amber-300 w-3/4 max-w-2xl" />
                )}
              </div>
            )}

            {/* LEVEL 2: Senior / Mid Nodes */}
            {level2.length > 0 && (
              <div className="flex flex-wrap justify-center gap-5 sm:gap-8 w-full">
                {level2.map((m) => (
                  <div key={m.id} className="flex flex-col items-center w-full sm:w-auto">
                    {level1.length > 0 && (
                      <div className="hidden sm:block w-0.5 h-5 bg-amber-300" />
                    )}
                    <TreeNodeCard name={m.name} designation={m.designation} />
                  </div>
                ))}
              </div>
            )}

            {/* Connector from Level 2 to Level 3 */}
            {level3.length > 0 && (level1.length > 0 || level2.length > 0) && (
              <div className="flex flex-col items-center w-full">
                <div className="w-0.5 h-8 bg-slate-300" />
                {level3.length > 1 && (
                  <div className="hidden sm:block h-0.5 bg-slate-300 w-4/5 max-w-4xl" />
                )}
              </div>
            )}

            {/* LEVEL 3: Coordinator / Committee Nodes */}
            {level3.length > 0 && (
              <div className="flex flex-wrap justify-center gap-5 sm:gap-6 w-full">
                {level3.map((m) => (
                  <div key={m.id} className="flex flex-col items-center w-full sm:w-auto">
                    {(level1.length > 0 || level2.length > 0) && (
                      <div className="hidden sm:block w-0.5 h-5 bg-slate-300" />
                    )}
                    <TreeNodeCard name={m.name} designation={m.designation} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
