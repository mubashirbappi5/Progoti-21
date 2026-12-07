"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Users,
  ShieldCheck,
  Loader2,
  School,
  Ticket,
  Award,
  Check,
  X,
  CalendarClock,
  Save,
} from "lucide-react";

function toDateTimeLocal(iso: string): string {
  if (!iso) return "";
  // Extract YYYY-MM-DDTHH:mm if already ISO-like
  const m = iso.match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/);
  if (m) return m[1];
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 16);
}

interface Member {
  id: string;
  name: string;
  designation: string;
  panel: "coordinator" | "advisor";
  level: number;
  sortOrder: number;
}

export default function AdminLeadershipPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState<Member[]>([]);
  const [activePanelFilter, setActivePanelFilter] = useState<
    "all" | "coordinator" | "advisor"
  >("all");

  // Form state (supports both Add and Edit)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [panel, setPanel] = useState<"coordinator" | "advisor">("coordinator");
  const [level, setLevel] = useState<number>(2);
  const [sortOrder, setSortOrder] = useState<number>(1);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Countdown & Start Date Settings
  const [termStart, setTermStart] = useState("2024-08-24T00:00");
  const [termEnd, setTermEnd] = useState("2027-08-24T00:00");
  const [savingSettings, setSavingSettings] = useState(false);

  const fetchMembers = async () => {
    try {
      const res = await fetch("/api/admin/leadership", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (data.success) {
        setMembers(data.members || []);
      }
    } catch (err) {
      console.error("Failed loading members:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
    fetch("/api/admin/leadership/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.settings) {
          setTermStart(toDateTimeLocal(d.settings.termStart));
          setTermEnd(toDateTimeLocal(d.settings.termEnd));
        }
      })
      .catch(() => {});
  }, []);

  const handleSetThreeYears = () => {
    if (!termStart) return;
    const d = new Date(termStart);
    if (isNaN(d.getTime())) return;
    d.setFullYear(d.getFullYear() + 3);
    const pad = (n: number) => String(n).padStart(2, "0");
    const formatted = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
      d.getDate()
    )}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    setTermEnd(formatted);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const startIso = termStart.includes("+") ? termStart : `${termStart}:00+06:00`;
      const endIso = termEnd.includes("+") ? termEnd : `${termEnd}:00+06:00`;

      const res = await fetch("/api/admin/leadership/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ termStart: startIso, termEnd: endIso }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(data.message);
      } else {
        alert(data.error || "সেটিংস সংরক্ষণ করা যায়নি।");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDesignation("");
    setPanel("coordinator");
    setLevel(2);
    setSortOrder(1);
  };

  const handleEditClick = (m: Member) => {
    setEditingId(m.id);
    setName(m.name);
    setDesignation(m.designation);
    setPanel(m.panel);
    setLevel(m.level);
    setSortOrder(m.sortOrder);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = editingId
        ? `/api/admin/leadership/${editingId}`
        : "/api/admin/leadership";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, designation, panel, level, sortOrder }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.error || "সংরক্ষণ করা যায়নি।");
      } else {
        showToast(
          editingId
            ? "সদস্যের তথ্য আপডেট করা হয়েছে!"
            : "নতুন সদস্য সফলভাবে যোগ করা হয়েছে!"
        );
        resetForm();
        await fetchMembers();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("আপনি কি নিশ্চিতভাবে এই সদস্যকে তালিকা থেকে মুছে ফেলতে চান?"))
      return;
    const res = await fetch(`/api/admin/leadership/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("সদস্য মুছে ফেলা হয়েছে।");
      if (editingId === id) resetForm();
      await fetchMembers();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
  };

  const filtered = members.filter(
    (m) => activePanelFilter === "all" || m.panel === activePanelFilter
  );

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
        <Loader2 className="w-7 h-7 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-6 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-slate-200 bg-white p-1 shrink-0">
            <Image
              src="/images/logo.jpg"
              alt="Progoti 21"
              fill
              className="object-contain"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
              <School className="w-3 h-3 text-amber-600" />
              অ্যাডমিন প্যানেল
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              নেতৃত্ব ও পদবি ব্যবস্থাপনা (Tree System)
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/reunion"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200"
          >
            <Ticket className="w-3.5 h-3.5 text-amber-600" />
            <span>পুনর্মিলনী পেমেন্ট</span>
          </Link>

          <Link
            href="/admin/leadership"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold shadow-sm"
          >
            <Award className="w-3.5 h-3.5" />
            <span>নেতৃত্ব ও পদবি</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-bold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>লগআউট</span>
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold shadow-sm">
          {toast}
        </div>
      )}

      {/* Countdown & Starting Date Settings */}
      <form
        onSubmit={handleSaveSettings}
        className="bg-white border border-amber-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-amber-600" />
            <span>প্যানেলের শুরুর সময় ও কাউন্টডাউন সেটিংস</span>
          </h2>
          <button
            type="button"
            onClick={handleSetThreeYears}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 self-start sm:self-auto transition-colors"
          >
            + ৩ বছর অটো সেট করুন
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              শুরুর তারিখ ও সময় (Start Time)
            </label>
            <input
              type="datetime-local"
              required
              value={termStart}
              onChange={(e) => setTermStart(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              কাউন্টডাউন শেষের সময় (End Time)
            </label>
            <input
              type="datetime-local"
              required
              value={termEnd}
              onChange={(e) => setTermEnd(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={savingSettings}
              className="w-full py-2.5 px-5 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {savingSettings ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>সময় ও কাউন্টডাউন সেভ করুন</span>
            </button>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Add / Edit Form */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              {editingId ? (
                <>
                  <Pencil className="w-4 h-4 text-amber-600" />
                  <span>সদস্য ও পদবি সম্পাদনা</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-amber-600" />
                  <span>নতুন সদস্য ও পদবি যোগ করুন</span>
                </>
              )}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>বাতিল</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                সদস্যের নাম *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: তানভীর আহমেদ"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                পদবি (Designation) *
              </label>
              <input
                type="text"
                required
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="যেমন: প্রধান সমন্বয়ক / জ্যেষ্ঠ উপদেষ্টা"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  প্যানেল নির্বাচন *
                </label>
                <select
                  value={panel}
                  onChange={(e) =>
                    setPanel(e.target.value as "coordinator" | "advisor")
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-amber-500"
                >
                  <option value="coordinator">সমন্বয়ক (Coordinator)</option>
                  <option value="advisor">উপদেষ্টা (Advisor)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ট্রি স্তর (Tree Level) *
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-amber-500"
                >
                  <option value={1}>Level 1 (শীর্ষ / Chief)</option>
                  <option value={2}>Level 2 (মধ্যম / Senior)</option>
                  <option value={3}>Level 3 (সদস্য / Executive)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ক্রম (Sort Order)
              </label>
              <input
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Check className="w-4 h-4" />
              )}
              <span>
                {editingId ? "আপডেট সংরক্ষণ করুন" : "তালিকায় যোগ করুন"}
              </span>
            </button>
          </form>
        </div>

        {/* Members List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(["all", "coordinator", "advisor"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setActivePanelFilter(p)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    activePanelFilter === p
                      ? "bg-amber-500 text-slate-950"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {p === "all"
                    ? `সবগুলো (${members.length})`
                    : p === "coordinator"
                    ? `Coordinator (${
                        members.filter((m) => m.panel === "coordinator").length
                      })`
                    : `Advisor (${
                        members.filter((m) => m.panel === "advisor").length
                      })`}
                </button>
              ))}
            </div>

            <Link
              href="/leadership"
              target="_blank"
              className="text-xs font-bold text-amber-700 hover:underline"
            >
              লাইভ ট্রি দেখুন →
            </Link>
          </div>

          <div className="space-y-3">
            {filtered.map((m) => (
              <div
                key={m.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        m.panel === "coordinator"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-sky-100 text-sky-800"
                      }`}
                    >
                      {m.panel === "coordinator" ? (
                        <Users className="w-3 h-3" />
                      ) : (
                        <ShieldCheck className="w-3 h-3" />
                      )}
                      {m.panel === "coordinator" ? "Coordinator" : "Advisor"}
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      Level {m.level}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {m.name}
                  </h3>
                  <p className="text-xs font-semibold text-amber-700">
                    {m.designation}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditClick(m)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-900 transition-colors"
                    title="সম্পাদনা"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                    title="মুছে ফেলুন"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

