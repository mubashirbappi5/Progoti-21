"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Shirt,
  Camera,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  Search,
  Clock,
  Sparkles,
  QrCode,
  ArrowRight,
  Gift,
  UtensilsCrossed,
  Coffee,
  Trophy,
  Music,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  TSHIRT_SIZES,
  PAYMENT_PROVIDERS,
  REUNION_FEE,
} from "@/lib/reunion-validations";

const DEFAULT_PAYMENT_NUMBERS: Record<
  string,
  { accountNumber: string; accountType: string }
> = {
  bKash: { accountNumber: "01700-000000", accountType: "Send Money" },
  Nagad: { accountNumber: "01800-000000", accountType: "Send Money" },
  Rocket: { accountNumber: "01900-000000", accountType: "Send Money" },
};

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 420;
        let { width, height } = img;
        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported"));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("Invalid image"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Failed reading file"));
    reader.readAsDataURL(file);
  });
}

export default function ReunionRegistrationPage() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const [activeTab, setActiveTab] = useState<"register" | "status">("register");

  // Registration Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [tshirtSize, setTshirtSize] = useState<string>("");
  const [photoDataUrl, setPhotoDataUrl] = useState<string>("");
  const [paymentProvider, setPaymentProvider] = useState<string>("bKash");
  const [senderNumber, setSenderNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [cashReceiver, setCashReceiver] = useState("");
  const [copiedProvider, setCopiedProvider] = useState<string | null>(null);
  const [paymentNumbers, setPaymentNumbers] = useState(DEFAULT_PAYMENT_NUMBERS);
  const [cashReceivers, setCashReceivers] = useState<
    { id: string; name: string; designation?: string; phone?: string }[]
  >([]);
  const [participants, setParticipants] = useState<
    { fullName: string; status: string }[]
  >([]);

  useEffect(() => {
    fetch("/api/reunion/payment-numbers", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.numbers) {
          setPaymentNumbers(d.numbers);
        }
      })
      .catch(() => {});

    fetch("/api/reunion/cash-receivers", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.receivers)) {
          setCashReceivers(d.receivers);
        }
      })
      .catch(() => {});

    fetch("/api/reunion/participants", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.participants)) {
          setParticipants(d.participants);
        }
      })
      .catch(() => {});
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  // Status Checker State
  const [statusQuery, setStatusQuery] = useState("");
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusResult, setStatusResult] = useState<any | null>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setPhotoDataUrl(compressed);
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.photoDataUrl;
        return next;
      });
    } catch {
      setFormError(
        isBn
          ? "ছবি প্রসেস করা যায়নি। অনুগ্রহ করে একটি সঠিক JPG/PNG ছবি দিন।"
          : "Could not process image. Please upload a valid JPG/PNG photo."
      );
    }
  };

  const handleCopyNumber = (provider: string) => {
    const num = paymentNumbers[provider]?.accountNumber || "";
    navigator.clipboard.writeText(num);
    setCopiedProvider(provider);
    setTimeout(() => setCopiedProvider(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/reunion/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          mobileNumber,
          tshirtSize,
          photoDataUrl,
          paymentProvider,
          senderNumber,
          transactionId,
          cashReceiver,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFormError(data.error || "রেজিস্ট্রেশন সম্পন্ন হয়নি।");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitting(false);
        return;
      }

      setSubmittedCode(data.registrationCode);
      setSubmitting(false);
    } catch {
      setFormError(
        isBn
          ? "নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।"
          : "Network error. Please try again."
      );
      setSubmitting(false);
    }
  };

  const handleStatusCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusQuery.trim()) return;
    setCheckingStatus(true);
    setStatusError(null);
    setStatusResult(null);

    try {
      const res = await fetch(
        `/api/reunion/status?q=${encodeURIComponent(statusQuery.trim())}`
      );
      const data = await res.json();
      if (!res.ok || !data.found) {
        setStatusError(
          data.error ||
            (isBn
              ? "কোনো রেজিস্ট্রেশন পাওয়া যায়নি।"
              : "No registration found.")
        );
      } else {
        setStatusResult(data.registration);
      }
    } catch {
      setStatusError(
        isBn ? "যাচাই করতে সমস্যা হয়েছে।" : "Failed to verify status."
      );
    } finally {
      setCheckingStatus(false);
    }
  };

  return (
    <div className="flex flex-col bg-slate-50 min-h-[85vh]">
      {/* Header */}
      <section className="bg-gradient-to-b from-white via-amber-50/30 to-white border-b border-slate-200 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {isBn
                ? "প্রগতি ২১ • ঈদ-উল-ফিতর পুনর্মিলনী ২০২৭"
                : "Progoti 21 • Eid-ul-Fitr Reunion 2027"}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {isBn
              ? "পুনর্মিলনী ২০২৭ রেজিস্ট্রেশন"
              : "Reunion 2027 Registration"}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {isBn
              ? "প্রথমে পেমেন্ট সম্পন্ন করে ট্রানজেকশন নম্বরসহ ফর্মটি জমা দিন। অ্যাডমিন যাচাইয়ের পর ইমেইলে আপনার QR কোডসহ আমন্ত্রণপত্র পাঠানো হবে।"
              : "Complete your payment first, select your provider, and submit your Transaction ID. Once verified by admin, your QR-coded Invitation Card will be emailed to you."}
          </p>

          {/* 2 Tabs */}
          <div className="mt-6 inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("register")}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "register"
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isBn ? "নতুন রেজিস্ট্রেশন" : "New Registration"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("status")}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "status"
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isBn ? "স্ট্যাটাস ও আমন্ত্রণপত্র" : "Status & Invitation Card"}
            </button>
          </div>
        </div>
      </section>

      {/* Serial Registered Participants Marquee */}
      {participants.length > 0 && (
        <div className="bg-amber-50/90 border-b border-amber-200/80 py-2.5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isBn
                  ? `নিবন্ধিত (${participants.length})`
                  : `Registered (${participants.length})`}
              </span>
            </span>

            <div className="flex-1 overflow-hidden relative">
              <div className="animate-progoti-marquee items-center gap-3">
                {[...participants, ...participants].map((p, idx) => {
                  const serial = (idx % participants.length) + 1;
                  return (
                    <span
                      key={`${idx}-${p.fullName}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-200 text-xs font-semibold text-slate-800 shadow-sm whitespace-nowrap"
                    >
                      <span className="font-mono font-bold text-amber-700">
                        #{serial}
                      </span>
                      <span>{p.fullName}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Status Checker at Top when Status Tab is Active */}
      {activeTab === "status" && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-9 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {isBn
                  ? "রেজিস্ট্রেশন স্ট্যাটাস ও আমন্ত্রণপত্র যাচাই"
                  : "Check Registration Status & Invitation Card"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {isBn
                  ? "আপনার মোবাইল নম্বর অথবা রেজিস্ট্রেশন কোড (P21-27-XXXX) দিয়ে স্ট্যাটাস দেখুন।"
                  : "Enter your registered mobile number or registration code (P21-27-XXXX)."}
              </p>
            </div>

            <form
              onSubmit={handleStatusCheck}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={statusQuery}
                  onChange={(e) => setStatusQuery(e.target.value)}
                  placeholder="017XXXXXXXX / P21-27-XXXXXX"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                disabled={checkingStatus}
                className="px-6 py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors flex items-center justify-center gap-2 shrink-0"
              >
                {checkingStatus ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                <span>{isBn ? "খুঁজুন" : "Check"}</span>
              </button>
            </form>

            {statusError && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm">
                {statusError}
              </div>
            )}

            {statusResult && (
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      {statusResult.registrationCode}
                    </p>
                    <h3 className="text-lg font-bold text-slate-900">
                      {statusResult.fullName}
                    </h3>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      statusResult.status === "approved"
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        : statusResult.status === "rejected"
                        ? "bg-rose-100 text-rose-800 border border-rose-200"
                        : "bg-amber-100 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {statusResult.status === "approved"
                      ? isBn
                        ? "✓ অনুমোদিত (Approved)"
                        : "✓ Approved"
                      : statusResult.status === "rejected"
                      ? isBn
                        ? "বাতিল (Rejected)"
                        : "Rejected"
                      : isBn
                      ? "⏳ যাচাই চলছে (Pending)"
                      : "⏳ Pending"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500">T-Shirt Size: </span>
                    <span className="font-bold text-slate-900">
                      {statusResult.tshirtSize}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Payment: </span>
                    <span className="font-bold text-slate-900">
                      {statusResult.paymentProvider} (৳{statusResult.paymentAmount})
                    </span>
                  </div>
                </div>

                {statusResult.status === "approved" && (
                  <Link
                    href={`/invitation/${statusResult.registrationCode}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>
                      {isBn
                        ? "QR কোডসহ আমন্ত্রণপত্র দেখুন ও প্রিন্ট করুন"
                        : "View & Print QR Invitation Card"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* What's Included in Reunion 2027 */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-b border-slate-200/80">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-2">
            <Gift className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {isBn
                ? "আয়োজনের বিশেষ আকর্ষণ"
                : "Reunion Highlights & Attractions"}
            </span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {isBn
              ? "আমাদের পুনর্মিলনীতে যা যা থাকছে"
              : "What's Included in Reunion 2027"}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            {isBn
              ? "সারাদিনের জমজমাট আয়োজন, খাবার, খেলাধুলা ও স্পেশাল গিফট বক্সের এক অনন্য মিলনমেলা।"
              : "Enjoy a full day of celebration, delicious food, fun games, and exclusive batch gifts."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: Gift,
              badge: isBn ? "স্পেশাল স্মারক" : "Exclusive Gift",
              title: isBn ? "কাস্টমাইজড গিফট বক্স" : "Customized Gift Box",
              desc: isBn
                ? "প্রগতি ২১-এর অফিসিয়াল লোগো ও ব্যাচ থিমযুক্ত প্রিমিয়াম গিফট বক্স (আপনার পছন্দের সাইজের ব্যাচ টি-শার্ট ও স্মারকসহ)।"
                : "Exclusive Progoti 21 themed gift box featuring your custom-sized batch T-shirt and memorable keepsakes.",
            },
            {
              icon: UtensilsCrossed,
              badge: isBn ? "দুপুরের ভোজ" : "Main Feast",
              title: isBn ? "দুপুরের বিশেষ খাবার (Lunch)" : "Grand Reunion Lunch",
              desc: isBn
                ? "সকল বন্ধুদের সাথে একসাথে বসে সুস্বাদু ও মানসম্মত দুপুরের রাজকীয় মধ্যাহ্নভোজ ও পানীয়।"
                : "A delicious, well-curated grand lunch feast enjoyed together with all batchmates.",
            },
            {
              icon: Coffee,
              badge: isBn ? "বিকালের আড্ডা" : "Tea & Adda",
              title: isBn ? "সন্ধ্যার নাস্তা (Evening Snacks)" : "Evening Snacks & Tea",
              desc: isBn
                ? "গল্প আর আড্ডার ফাঁকে বিকাল ও সন্ধ্যায় গরম চা-কফি এবং মুখরোচক সন্ধ্যার নাস্তার আয়োজন।"
                : "Warm tea, coffee, and savory evening snacks to keep the conversations and laughter flowing.",
            },
            {
              icon: Trophy,
              badge: isBn ? "আকর্ষণীয় পুরস্কার" : "Exciting Prizes",
              title: isBn
                ? "ফান গেমস ও র‍্যাফেল ড্র"
                : "Fun, Games & Raffle Draw",
              desc: isBn
                ? "বন্ধুদের নিয়ে মজার সব খেলাধুলা, কুইজ প্রতিযোগিতা এবং মেগা র‍্যাফেল ড্র-তে থাকছে দারুণ সব পুরস্কার!"
                : "Engaging group games, fun competitions, and an exciting mega Raffle Draw with amazing prizes!",
            },
            {
              icon: Music,
              badge: isBn ? "সাংস্কৃতিক পর্ব" : "Live Vibes",
              title: isBn
                ? "সাংস্কৃতিক অনুষ্ঠান ও আড্ডা"
                : "Cultural Program & Music",
              desc: isBn
                ? "বন্ধুদের পরিবেশনায় প্রাণবন্ত গান, আবৃত্তি, স্মৃতিচারণ এবং পুরোনো স্কুল জীবনের গল্পে ফিরে যাওয়া।"
                : "Live music, batchmate performances, storytelling, and reliving our golden school memories.",
            },
            {
              icon: Camera,
              badge: isBn ? "ফটো সেশন" : "Memories",
              title: isBn
                ? "ফটো বুথ ও গ্রুপ ফটোগ্রাফি"
                : "Photo Booth & Group Shots",
              desc: isBn
                ? "সাজানো ফটো বুথ ও প্রফেশনাল ফটোগ্রাফির মাধ্যমে দিনটির প্রতিটি আনন্দঘন মুহূর্ত ফ্রেমবন্দি করা।"
                : "Dedicated photo booth and professional group photography to capture every unforgettable smile.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        {/* TAB 1: REGISTRATION */}
        {activeTab === "register" && (
          <>
            {submittedCode ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 text-center shadow-md space-y-5">
                <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {isBn
                    ? "রেজিস্ট্রেশন অনুরোধ জমা হয়েছে!"
                    : "Registration Request Submitted!"}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto">
                  {isBn
                    ? `ধন্যবাদ ${fullName}! আপনার পেমেন্ট (${
                        paymentProvider === "Cash"
                          ? `ক্যাশ: ${cashReceiver}`
                          : `TrxID: ${transactionId}`
                      }) বর্তমানে অ্যাডমিন যাচাইয়ের অপেক্ষায় আছে। অনুমোদিত হওয়া মাত্রই ${email} ঠিকানায় আপনার ছবি ও QR কোডসহ আমন্ত্রণপত্র পাঠানো হবে।`
                    : `Thank you ${fullName}! Your payment (${
                        paymentProvider === "Cash"
                          ? `Cash: ${cashReceiver}`
                          : `TrxID: ${transactionId}`
                      }) is pending admin verification. Once approved, your official QR-coded invitation card with your photo will be emailed to ${email}.`}
                </p>

                <div className="inline-block px-5 py-3 rounded-2xl bg-amber-50 border border-amber-200">
                  <p className="text-xs text-amber-800 font-semibold">
                    {isBn ? "আপনার রেজিস্ট্রেশন কোড" : "Your Registration Code"}
                  </p>
                  <p className="text-xl font-mono font-bold text-slate-900 mt-0.5">
                    {submittedCode}
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStatusQuery(submittedCode);
                      setActiveTab("status");
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>{isBn ? "স্ট্যাটাস দেখুন" : "Check Status"}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-9 shadow-sm space-y-8"
              >
                {formError && (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Section 1: Personal Info & Photo */}
                <div className="space-y-5">
                  <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <User className="w-5 h-5 text-amber-500" />
                    <span>
                      {isBn
                        ? "১. ব্যক্তিগত তথ্য, টি-শার্ট সাইজ ও ছবি"
                        : "1. Personal Info, T-Shirt Size & Photo"}
                    </span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isBn ? "পূর্ণ নাম" : "Full Name"} *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isBn ? "আপনার পূর্ণ নাম" : "Your full name"}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-amber-500"
                      />
                      {fieldErrors.fullName && (
                        <p className="text-xs text-rose-600 mt-1">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isBn ? "মোবাইল নম্বর" : "Mobile Number"} *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                        <input
                          type="tel"
                          required
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value)}
                          placeholder="017XXXXXXXX"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      {fieldErrors.mobileNumber && (
                        <p className="text-xs text-rose-600 mt-1">
                          {fieldErrors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isBn
                        ? "ইমেইল ঠিকানা (আমন্ত্রণপত্র ও কনফার্মেশন পাঠানোর জন্য)"
                        : "Email Address (for confirmation & invitation card)"}{" "}
                      *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    {fieldErrors.email && (
                      <p className="text-xs text-rose-600 mt-1">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  {/* T-Shirt Size */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                      <Shirt className="w-4 h-4 text-amber-600" />
                      <span>
                        {isBn ? "টি-শার্ট সাইজ নির্বাচন করুন" : "Select T-Shirt Size"} *
                      </span>
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {TSHIRT_SIZES.map((size) => {
                        const selected = tshirtSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setTshirtSize(size)}
                            className={`py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                              selected
                                ? "border-amber-500 bg-amber-50 text-amber-950 shadow-sm"
                                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.tshirtSize && (
                      <p className="text-xs text-rose-600 mt-1">
                        {fieldErrors.tshirtSize}
                      </p>
                    )}
                  </div>

                  {/* Photo Upload */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-amber-600" />
                      <span>
                        {isBn
                          ? "আপনার ছবি আপলোড করুন (আমন্ত্রণপত্রে যুক্ত হবে)"
                          : "Upload Your Photo (for your Invitation Card)"}{" "}
                        *
                      </span>
                    </label>
                    <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-amber-200 bg-white flex items-center justify-center shrink-0">
                        {photoDataUrl ? (
                          <img
                            src={photoDataUrl}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Camera className="w-7 h-7 text-slate-300" />
                        )}
                      </div>
                      <div className="flex-1 text-center sm:text-left space-y-2">
                        <input
                          type="file"
                          accept="image/*"
                          required={!photoDataUrl}
                          onChange={handlePhotoChange}
                          className="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-amber-500 file:text-slate-950 hover:file:bg-amber-600 cursor-pointer"
                        />
                        <p className="text-[11px] text-slate-500">
                          {isBn
                            ? "স্পষ্ট মুখমণ্ডলের ছবি দিন (JPG/PNG)।"
                            : "Upload a clear portrait photo (JPG/PNG)."}
                        </p>
                      </div>
                    </div>
                    {fieldErrors.photoDataUrl && (
                      <p className="text-xs text-rose-600 mt-1">
                        {fieldErrors.photoDataUrl}
                      </p>
                    )}
                  </div>
                </div>

                {/* Section 2: Payment Info */}
                <div className="space-y-5 pt-4 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-amber-500" />
                      <span>
                        {isBn
                          ? "২. পেমেন্ট তথ্য (৳৫০০ টাকা)"
                          : "2. Payment Details (৳500 BDT)"}
                      </span>
                    </h2>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
                      Fee: ৳{REUNION_FEE}
                    </span>
                  </div>

                  {/* Payment Provider Selection */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {PAYMENT_PROVIDERS.map((provider) => {
                      const selected = paymentProvider === provider;
                      const isCash = provider === "Cash";
                      return (
                        <div
                          key={provider}
                          onClick={() => setPaymentProvider(provider)}
                          className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                            selected
                              ? "border-amber-500 bg-amber-50/70 shadow-sm"
                              : "border-slate-200 bg-slate-50 hover:border-amber-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-sm text-slate-900">
                              {isCash ? (isBn ? "ক্যাশ (Cash)" : "Cash") : provider}
                            </span>
                            {selected && (
                              <CheckCircle2 className="w-4 h-4 text-amber-600" />
                            )}
                          </div>
                          {isCash ? (
                            <p className="mt-2 text-[11px] text-slate-600 font-medium">
                              {isBn ? "হাতে-হাতে জমা দিন" : "Handover in person"}
                            </p>
                          ) : (
                            <div className="mt-2 flex items-center justify-between gap-1 text-[11px] text-slate-600">
                              <div className="min-w-0">
                                <span className="font-mono font-semibold block truncate">
                                  {paymentNumbers[provider]?.accountNumber}
                                </span>
                                <span className="text-[10px] text-slate-500">
                                  ({paymentNumbers[provider]?.accountType})
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCopyNumber(provider);
                                }}
                                className="p-1 rounded bg-white border border-slate-200 hover:bg-slate-100 shrink-0"
                                title="Copy Number"
                              >
                                {copiedProvider === provider ? (
                                  <Check className="w-3 h-3 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3 h-3 text-slate-500" />
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {paymentProvider === "Cash" ? (
                    <div className="space-y-4">
                      <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                        {isBn
                          ? "নিচের নির্ধারিত প্রতিনিধিদের মধ্যে আপনি যার কাছে ৳৫০০ ক্যাশ টাকা দিয়েছেন, তার নাম নির্বাচন করে আবেদন জমা দিন।"
                          : "Select the assigned representative to whom you handed the ৳500 cash payment, then submit your registration."}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isBn
                            ? "কার কাছে ক্যাশ টাকা দিয়েছেন? নির্বাচন করুন"
                            : "Who did you pay cash to? Select receiver"}{" "}
                          *
                        </label>
                        <select
                          required
                          value={cashReceiver}
                          onChange={(e) => setCashReceiver(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-medium focus:bg-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="">
                            {isBn
                              ? "-- প্রতিনিধির নাম নির্বাচন করুন --"
                              : "-- Select Cash Receiver --"}
                          </option>
                          {cashReceivers.map((r) => {
                            const label = [
                              r.name,
                              r.designation ? `(${r.designation})` : "",
                              r.phone ? `- ${r.phone}` : "",
                            ]
                              .filter(Boolean)
                              .join(" ");
                            return (
                              <option key={r.id} value={r.name}>
                                {label}
                              </option>
                            );
                          })}
                        </select>
                        {fieldErrors.cashReceiver && (
                          <p className="text-xs text-rose-600 mt-1">
                            {fieldErrors.cashReceiver}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                        {isBn
                          ? `উপরের নির্বাচিত ${paymentProvider} নম্বরে প্রথমে ৳৫০০ টাকা Send Money করুন, তারপর আপনার প্রেরিত নম্বর ও ট্রানজেকশন আইডি (TrxID) নিচে লিখুন।`
                          : `First Send Money ৳500 BDT to the selected ${paymentProvider} number above, then enter your sender mobile number and Transaction ID (TrxID) below.`}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {isBn
                              ? `যে নম্বর থেকে ${paymentProvider} করেছেন`
                              : `Sender ${paymentProvider} Number`}{" "}
                            *
                          </label>
                          <input
                            type="tel"
                            required
                            value={senderNumber}
                            onChange={(e) => setSenderNumber(e.target.value)}
                            placeholder="017XXXXXXXX"
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-amber-500"
                          />
                          {fieldErrors.senderNumber && (
                            <p className="text-xs text-rose-600 mt-1">
                              {fieldErrors.senderNumber}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {isBn
                              ? "ট্রানজেকশন আইডি (TrxID)"
                              : "Transaction ID (TrxID)"}{" "}
                            *
                          </label>
                          <input
                            type="text"
                            required
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            placeholder="e.g., B8A7C9D21X"
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono text-sm focus:bg-white focus:outline-none focus:border-amber-500"
                          />
                          {fieldErrors.transactionId && (
                            <p className="text-xs text-rose-600 mt-1">
                              {fieldErrors.transactionId}
                            </p>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl font-bold text-sm sm:text-base bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {isBn ? "জমা দেওয়া হচ্ছে..." : "Submitting..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {isBn
                          ? "রেজিস্ট্রেশন ও পেমেন্ট তথ্য জমা দিন"
                          : "Submit Registration & Payment"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </>
        )}
      </section>
    </div>
  );
}
