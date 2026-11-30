"use client";

import { ImageIcon } from "lucide-react";
import PhotoGallery from "@/components/PhotoGallery";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

export default function GalleryPage() {
  const { lang } = useLanguage();
  const g = getCopy(lang).gallery;

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white via-amber-50/30 to-white border-b border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-3">
            <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
            <span>{g.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {g.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {g.subtitle}
          </p>
        </div>
      </section>

      {/* Full Interactive Photo Gallery */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <PhotoGallery showFilters={true} />
      </section>
    </div>
  );
}
