"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/lib/i18n";

interface PhotoGalleryProps {
  limit?: number;
  showFilters?: boolean;
}

export default function PhotoGallery({
  limit,
  showFilters = true,
}: PhotoGalleryProps) {
  const { lang } = useLanguage();
  const t = getCopy(lang).gallery;
  const allItems = t.items;

  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "campus" | "memories"
  >("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const filteredItems = allItems
    .filter((item) => {
      if (selectedFilter === "all") return true;
      return item.category === selectedFilter;
    })
    .slice(0, limit ?? allItems.length);

  const campusCount = allItems.filter((i) => i.category === "campus").length;
  const memoriesCount = allItems.filter((i) => i.category === "memories").length;

  const handleNext = useCallback(() => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) =>
      prev !== null ? (prev + 1) % filteredItems.length : null
    );
  }, [activePhotoIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) =>
      prev !== null
        ? (prev - 1 + filteredItems.length) % filteredItems.length
        : null
    );
  }, [activePhotoIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === "Escape") setActivePhotoIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, handleNext, handlePrev]);

  return (
    <div className="w-full">
      {/* Category Filter Pills */}
      {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => {
              setSelectedFilter("all");
              setActivePhotoIndex(null);
            }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedFilter === "all"
                ? "bg-amber-500 text-slate-950 font-semibold shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {t.all} ({allItems.length})
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedFilter("campus");
              setActivePhotoIndex(null);
            }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedFilter === "campus"
                ? "bg-amber-500 text-slate-950 font-semibold shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {t.campus} ({campusCount})
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedFilter("memories");
              setActivePhotoIndex(null);
            }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedFilter === "memories"
                ? "bg-amber-500 text-slate-950 font-semibold shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {t.memories} ({memoriesCount})
          </button>
        </div>
      )}

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((img, idx) => (
          <div
            key={img.id}
            onClick={() => setActivePhotoIndex(idx)}
            className="group cursor-pointer bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-amber-400 transition-all duration-300 flex flex-col"
          >
            <div className="relative h-60 sm:h-64 w-full bg-slate-100 overflow-hidden">
              <Image
                src={img.src}
                alt={img.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-transparent transition-colors" />

              {/* Category Badge */}
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 backdrop-blur-sm text-slate-800 border border-slate-200 shadow-sm">
                {img.categoryLabel}
              </span>

              {/* Hover Zoom Icon */}
              <div className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between border-t border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  {img.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {img.caption}
                </p>
              </div>
              <p className="text-[11px] text-amber-700 font-semibold mt-3 flex items-center gap-1">
                <span>{t.clickHint}</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox / Preview Modal */}
      {activePhotoIndex !== null && filteredItems[activePhotoIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between text-slate-900 bg-white">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-500/20 text-amber-800 border border-amber-500/30">
                  {filteredItems[activePhotoIndex].categoryLabel}
                </span>
                <span className="text-xs text-slate-500">
                  {activePhotoIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                title={t.closeTitle}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image View */}
            <div className="relative w-full h-[55vh] sm:h-[65vh] bg-slate-950 flex items-center justify-center">
              <Image
                src={filteredItems[activePhotoIndex].src}
                alt={filteredItems[activePhotoIndex].title}
                fill
                className="object-contain"
                priority
              />

              {/* Navigation Arrows */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-sm transition-all shadow"
                title={t.prevTitle}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-sm transition-all shadow"
                title={t.nextTitle}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Footer Caption */}
            <div className="p-4 sm:p-5 bg-white border-t border-slate-100 text-slate-900">
              <h4 className="text-lg font-bold text-slate-900">
                {filteredItems[activePhotoIndex].title}
              </h4>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {filteredItems[activePhotoIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
