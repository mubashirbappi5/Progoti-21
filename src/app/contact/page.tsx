"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Mail,
  School,
  Users,
  Send,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function ContactPage() {
  const { lang } = useLanguage();
  const c = getCopy(lang).contact;

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      `[Progoti 21] ${subject || "Message"} - ${name}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:info.progoti21@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setSent(true);
  };

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white via-amber-50/30 to-white border-b border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-3">
            <Mail className="w-3.5 h-3.5 text-amber-600" />
            <span>{c.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {c.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {c.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                {c.infoTitle}
              </h2>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">
                    {c.emailLabel}
                  </p>
                  <a
                    href="mailto:info.progoti21@gmail.com"
                    className="text-sm font-bold text-slate-900 hover:text-amber-700 transition-colors"
                  >
                    {c.emailValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0">
                  <School className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">
                    {c.campusLabel}
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {c.campusValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">
                    {c.batchLabel}
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {c.batchValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-900 h-48 shadow-sm">
              <Image
                src="/images/gallery/campus.jpg"
                alt={c.campusValue}
                fill
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white flex items-center gap-2 text-xs font-semibold">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{c.campusValue}</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            {sent ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {c.sentTitle}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {c.sentDesc}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setSubject("");
                    setMessage("");
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
                >
                  {c.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-xl font-bold text-slate-900">
                    {c.formTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {c.formDesc}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {c.nameLabel} <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={c.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {c.subjectLabel} <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={c.subjectPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {c.msgLabel} <span className="text-amber-500">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={c.msgPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{c.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
