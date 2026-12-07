"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  Search,
  RefreshCw,
  LogOut,
  Trash2,
  QrCode,
  Mail,
  Shirt,
  Loader2,
  School,
  Ticket,
  Award,
  CreditCard,
  Save,
} from "lucide-react";

export default function AdminReunionPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    totalCollected: 0,
  });

  const [filterStatus, setFilterStatus] = useState<
    "all" | "pending" | "approved" | "rejected"
  >("pending");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionId, setActionId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Payment Numbers Settings State
  const [showPaymentSettings, setShowPaymentSettings] = useState(false);
  const [savingNumbers, setSavingNumbers] = useState(false);
  const [paymentNumbers, setPaymentNumbers] = useState({
    bKash: { accountNumber: "01700-000000", accountType: "Send Money" },
    Nagad: { accountNumber: "01800-000000", accountType: "Send Money" },
    Rocket: { accountNumber: "01900-000000", accountType: "Send Money" },
  });

  // Cash Receivers State
  const [cashReceivers, setCashReceivers] = useState<
    { id: string; name: string; designation?: string; phone?: string }[]
  >([]);
  const [newReceiverName, setNewReceiverName] = useState("");
  const [newReceiverDesignation, setNewReceiverDesignation] = useState("");
  const [newReceiverPhone, setNewReceiverPhone] = useState("");
  const [addingReceiver, setAddingReceiver] = useState(false);

  const fetchRegistrations = async () => {
    try {
      const res = await fetch("/api/admin/reunion", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (data.success) {
        setRegistrations(data.registrations || []);
        setStats(data.stats || {});
      }
    } catch (err) {
      console.error("Failed loading reunion admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCashReceivers = () => {
    fetch("/api/admin/cash-receivers", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.receivers)) {
          setCashReceivers(d.receivers);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchRegistrations();
    fetchCashReceivers();
    fetch("/api/admin/payment-numbers", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.numbers) {
          setPaymentNumbers(d.numbers);
        }
      })
      .catch(() => {});
  }, []);

  const handleAddCashReceiver = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReceiverName.trim()) return;
    setAddingReceiver(true);
    try {
      const res = await fetch("/api/admin/cash-receivers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newReceiverName,
          designation: newReceiverDesignation,
          phone: newReceiverPhone,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setNewReceiverName("");
        setNewReceiverDesignation("");
        setNewReceiverPhone("");
        fetchCashReceivers();
        showToast("ক্যাশ গ্রহণকারী সফলভাবে যুক্ত করা হয়েছে!");
      } else {
        alert(data.error || "যোগ করা যায়নি।");
      }
    } finally {
      setAddingReceiver(false);
    }
  };

  const handleDeleteCashReceiver = async (id: string) => {
    if (!confirm("এই ক্যাশ গ্রহণকারীকে তালিকা থেকে সরাতে চান?")) return;
    const res = await fetch(`/api/admin/cash-receivers/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      fetchCashReceivers();
      showToast("তালিকা থেকে সরানো হয়েছে।");
    }
  };

  const handleSavePaymentNumbers = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingNumbers(true);
    try {
      const res = await fetch("/api/admin/payment-numbers", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentNumbers),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(data.message);
        setShowPaymentSettings(false);
      } else {
        alert(data.error || "সেভ করা যায়নি।");
      }
    } finally {
      setSavingNumbers(false);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 5000);
  };

  const handleApprove = async (id: string) => {
    setActionId(id);
    try {
      const res = await fetch(`/api/admin/reunion/${id}/approve`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(data.message);
        await fetchRegistrations();
      } else {
        alert(data.error || "অনুমোদন করা যায়নি।");
      }
    } catch {
      alert("সার্ভার সমস্যা হয়েছে।");
    } finally {
      setActionId(null);
    }
  };

  const handleReject = async (id: string) => {
    setActionId(id);
    try {
      const res = await fetch(`/api/admin/reunion/${id}/reject`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(data.message);
        await fetchRegistrations();
      }
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("আপনি কি নিশ্চিতভাবে এই রেকর্ডটি মুছে ফেলতে চান?")) return;
    setActionId(id);
    try {
      const res = await fetch(`/api/admin/reunion/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchRegistrations();
      }
    } finally {
      setActionId(null);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
  };

  const filtered = useMemo(() => {
    return registrations.filter((r) => {
      const matchesStatus =
        filterStatus === "all" || r.status === filterStatus;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        r.fullName?.toLowerCase().includes(q) ||
        r.mobileNumber?.includes(q) ||
        r.transactionId?.toLowerCase().includes(q) ||
        r.registrationCode?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [registrations, filterStatus, searchQuery]);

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
              পুনর্মিলনী ২০২৭ অ্যাডমিন প্যানেল
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              পেমেন্ট যাচাই ও আমন্ত্রণপত্র ব্যবস্থাপনা
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/reunion"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold shadow-sm"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>পুনর্মিলনী পেমেন্ট</span>
          </Link>

          <Link
            href="/admin/leadership"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200"
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>নেতৃত্ব ও পদবি</span>
          </Link>

          <button
            type="button"
            onClick={() => setShowPaymentSettings((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              showPaymentSettings
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200"
            }`}
          >
            <CreditCard className="w-3.5 h-3.5 text-amber-500" />
            <span>পেমেন্ট নম্বর সেটিংস</span>
          </button>

          <button
            type="button"
            onClick={fetchRegistrations}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            title="রিফ্রেশ"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-bold"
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

      {/* Payment Numbers & Cash Receivers Settings Card */}
      {showPaymentSettings && (
        <div className="space-y-5">
          <form
            onSubmit={handleSavePaymentNumbers}
            className="bg-white border-2 border-amber-300 rounded-2xl p-5 sm:p-6 shadow-md space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-amber-600" />
                <span>পেমেন্ট নম্বর পরিবর্তন করুন (bKash / Nagad / Rocket)</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(["bKash", "Nagad", "Rocket"] as const).map((provider) => (
                <div
                  key={provider}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <p className="text-sm font-bold text-slate-900">{provider}</p>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      নম্বর
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentNumbers[provider].accountNumber}
                      onChange={(e) =>
                        setPaymentNumbers((prev) => ({
                          ...prev,
                          [provider]: {
                            ...prev[provider],
                            accountNumber: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm font-mono text-slate-900 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      ধরন (যেমন: Send Money / Personal)
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentNumbers[provider].accountType}
                      onChange={(e) =>
                        setPaymentNumbers((prev) => ({
                          ...prev,
                          [provider]: {
                            ...prev[provider],
                            accountType: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowPaymentSettings(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
              >
                বন্ধ করুন
              </button>
              <button
                type="submit"
                disabled={savingNumbers}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold shadow-sm disabled:opacity-50"
              >
                {savingNumbers ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>নম্বর সংরক্ষণ করুন</span>
              </button>
            </div>
          </form>

          {/* Cash Receivers Assignment */}
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 sm:p-6 shadow-md space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              ক্যাশ গ্রহণকারী নির্ধারণ করুন (Cash Payment Receivers)
            </h2>

            <form
              onSubmit={handleAddCashReceiver}
              className="grid grid-cols-1 sm:grid-cols-4 gap-3"
            >
              <input
                type="text"
                required
                value={newReceiverName}
                onChange={(e) => setNewReceiverName(e.target.value)}
                placeholder="প্রতিনিধির নাম *"
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
              />
              <input
                type="text"
                value={newReceiverDesignation}
                onChange={(e) => setNewReceiverDesignation(e.target.value)}
                placeholder="পদবি (ঐচ্ছিক)"
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
              />
              <input
                type="text"
                value={newReceiverPhone}
                onChange={(e) => setNewReceiverPhone(e.target.value)}
                placeholder="মোবাইল (ঐচ্ছিক)"
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                disabled={addingReceiver}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors disabled:opacity-50"
              >
                {addingReceiver ? "যোগ হচ্ছে..." : "+ প্রতিনিধি যোগ করুন"}
              </button>
            </form>

            <div className="flex flex-wrap gap-2 pt-1">
              {cashReceivers.map((r) => (
                <div
                  key={r.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <span className="font-bold text-slate-900">{r.name}</span>
                  {r.designation && (
                    <span className="text-slate-500">({r.designation})</span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteCashReceiver(r.id)}
                    className="text-rose-500 hover:text-rose-700 font-bold ml-1"
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs text-slate-500 font-semibold">মোট আবেদন</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs text-amber-700 font-semibold">
            অপেক্ষমাণ (Pending)
          </span>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            {stats.pending}
          </p>
        </div>
        <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs text-emerald-700 font-semibold">
            অনুমোদিত (Approved)
          </span>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            {stats.approved}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs text-slate-500 font-semibold">
            মোট সংগৃহীত ফি
          </span>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            ৳{stats.totalCollected}
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["pending", "approved", "rejected", "all"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
                filterStatus === st
                  ? "bg-amber-500 text-slate-950"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st === "pending"
                ? `Pending (${stats.pending})`
                : st === "approved"
                ? `Approved (${stats.approved})`
                : st === "rejected"
                ? `Rejected (${stats.rejected})`
                : `All (${stats.total})`}
            </button>
          ))}
        </div>

        <div className="relative md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="নাম, মোবাইল, TrxID বা কোড..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Registrations List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.length > 0 ? (
          filtered.map((reg) => (
            <div
              key={reg.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                {/* Photo */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-amber-200 bg-slate-100 shrink-0">
                  <img
                    src={reg.photoDataUrl}
                    alt={reg.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      {reg.registrationCode}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        reg.status === "approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : reg.status === "rejected"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {reg.status.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 truncate">
                    {reg.fullName}
                  </h3>
                  <p className="text-xs text-slate-600 truncate">{reg.email}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700 pt-1">
                    <span className="font-mono font-semibold">
                      {reg.mobileNumber}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold bg-slate-100 px-2 py-0.5 rounded">
                      <Shirt className="w-3 h-3 text-amber-600" />
                      {reg.tshirtSize}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Box */}
              {reg.paymentProvider === "Cash" ? (
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">মাধ্যম</span>
                    <span className="font-bold text-slate-900">
                      Cash (হাতে-হাতে)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">
                      ক্যাশ গ্রহণকারী
                    </span>
                    <span className="font-bold text-amber-900">
                      {reg.cashReceiver || "—"}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">মাধ্যম</span>
                    <span className="font-bold text-slate-900">
                      {reg.paymentProvider}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">
                      প্রেরক নম্বর
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {reg.senderNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">TrxID</span>
                    <span className="font-mono font-bold text-amber-800 break-all">
                      {reg.transactionId}
                    </span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  {reg.status !== "approved" && (
                    <button
                      type="button"
                      disabled={actionId === reg.id}
                      onClick={() => handleApprove(reg.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors disabled:opacity-50"
                    >
                      {actionId === reg.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      <span>Approve &amp; Send Card</span>
                    </button>
                  )}

                  {reg.status === "pending" && (
                    <button
                      type="button"
                      disabled={actionId === reg.id}
                      onClick={() => handleReject(reg.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  )}

                  {reg.status === "approved" && (
                    <Link
                      href={`/invitation/${reg.registrationCode}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>View Invitation Card</span>
                    </Link>
                  )}

                  {reg.emailSent && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <Mail className="w-3.5 h-3.5" />
                      Sent
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(reg.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
            এই ক্যাটাগরিতে কোনো আবেদন পাওয়া যায়নি।
          </div>
        )}
      </div>
    </div>
  );
}
