"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, Presentation } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export type DeckImage = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  bg?: string;
};

export type DeckHighlight = {
  heading: string;
  text: string;
};

export type DeckSlide = {
  title: string;
  body: string;
  bullets?: string[];
  highlights?: DeckHighlight[];
  credit?: string;
  images?: DeckImage[];
  layout?: "single" | "duo" | "trio" | "insight";
};

function SlideCard({
  slide,
  accent = "#f4a7c1",
}: {
  slide: DeckSlide;
  accent?: string;
}) {
  const imgs = slide.images ?? [];
  const hasImages = imgs.length > 0 && slide.layout !== "insight";
  const isTrio = slide.layout === "trio" && imgs.length === 3;
  const isDuo = slide.layout === "duo" && imgs.length === 2;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#f4a7c1]/20 bg-[#12070c] shadow-2xl">
      <div
        className={`grid gap-6 p-6 md:p-8 ${
          hasImages ? "md:grid-cols-[1.15fr_0.85fr] md:items-center" : "grid-cols-1"
        }`}
      >
        {/* Visual pane (when slide includes images) */}
        {hasImages && (
          isTrio ? (
            <div className="grid grid-cols-2 gap-2.5">
              <div
                style={{ backgroundColor: imgs[0].bg ?? "#0b0508" }}
                className="col-span-2 aspect-[16/10] overflow-hidden rounded-xl border border-white/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgs[0].src}
                  alt={imgs[0].alt}
                  className={`h-full w-full ${imgs[0].fit === "contain" ? "object-contain p-2" : "object-cover"}`}
                />
              </div>
              {imgs.slice(1).map((img) => (
                <div
                  key={img.src}
                  style={{ backgroundColor: img.bg ?? "#0b0508" }}
                  className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`h-full w-full ${img.fit === "contain" ? "object-contain p-2" : "object-cover"}`}
                  />
                </div>
              ))}
            </div>
          ) : isDuo ? (
            <div className="grid grid-cols-2 gap-3">
              {imgs.map((img) => (
                <div
                  key={img.src}
                  style={{ backgroundColor: img.bg ?? "#0b0508" }}
                  className="aspect-[4/5] overflow-hidden rounded-xl border border-white/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`h-full w-full ${img.fit === "contain" ? "object-contain p-2" : "object-cover"}`}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{ backgroundColor: imgs[0].bg ?? "#0b0508" }}
              className="flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgs[0].src}
                alt={imgs[0].alt}
                className={`h-full w-full ${imgs[0].fit === "contain" ? "object-contain p-3" : "object-cover"}`}
              />
            </div>
          )
        )}

        {/* Narrative / Role & Insight pane */}
        <div className="flex flex-col gap-4 text-left">
          <h5 className="font-display text-xl font-bold leading-snug text-[#fde6ee] md:text-2xl">
            {slide.title}
          </h5>
          <p className="text-sm leading-relaxed text-[#fde6ee]/85 md:text-[15px]">
            {slide.body}
          </p>

          {slide.highlights && slide.highlights.length > 0 && (
            <div
              className={`mt-1 grid gap-3.5 ${
                !hasImages && slide.highlights.length >= 2 ? "md:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {slide.highlights.map((h) => (
                <div
                  key={h.heading}
                  className="rounded-xl border border-[#f4a7c1]/20 bg-[#1a0a12]/85 p-4"
                >
                  <div
                    style={{ color: accent }}
                    className="mb-1.5 text-xs font-semibold tracking-wide"
                  >
                    {h.heading}
                  </div>
                  <p className="text-xs leading-relaxed text-[#fde6ee]/85 md:text-sm">
                    {h.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          {slide.bullets && slide.bullets.length > 0 && (
            <ul className="mt-1 space-y-2 text-xs leading-relaxed text-[#f4a7c1]/90 md:text-sm">
              {slide.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    style={{ backgroundColor: accent }}
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {slide.credit && (
            <p className="mt-1 rounded-lg border border-[#f4a7c1]/20 bg-[#f4a7c1]/10 px-3.5 py-2 text-xs font-medium text-[#fbd0df]">
              {slide.credit}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectDeck({
  slides,
  accent = "#f4a7c1",
}: {
  slides: DeckSlide[];
  accent?: string;
}) {
  const [current, setCurrent] = useState(0);
  const [viewAll, setViewAll] = useState(false);

  const prev = useCallback(
    () => setCurrent((c) => (c > 0 ? c - 1 : slides.length - 1)),
    [slides.length]
  );
  const next = useCallback(
    () => setCurrent((c) => (c < slides.length - 1 ? c + 1 : 0)),
    [slides.length]
  );

  useEffect(() => {
    if (viewAll || slides.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewAll, slides.length, next, prev]);

  return (
    <div className="space-y-4 font-sans">
      {slides.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#f4a7c1]/75">
            {viewAll
              ? `Showing all ${slides.length} cards`
              : `Card ${current + 1} of ${slides.length} · use ← → or Next to see role & insights`}
          </p>
          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f4a7c1]/35 bg-[#f4a7c1]/10 px-3.5 py-1.5 text-xs font-semibold text-[#fbd0df] transition-colors hover:bg-[#f4a7c1] hover:text-[#1f0d14]"
          >
            {viewAll ? (
              <>
                <Presentation className="h-3.5 w-3.5" />
                Slide View
              </>
            ) : (
              <>
                <LayoutGrid className="h-3.5 w-3.5" />
                View All ({slides.length})
              </>
            )}
          </button>
        </div>
      )}

      {viewAll ? (
        <div className="space-y-5">
          {slides.map((s) => (
            <SlideCard key={s.title} slide={s} accent={accent} />
          ))}
        </div>
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.24 }}
            >
              <SlideCard slide={slides[current]} accent={accent} />
            </motion.div>
          </AnimatePresence>

          {slides.length > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {slides.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    style={idx === current ? { backgroundColor: accent, color: accent === "#e62b1e" ? "#ffffff" : "#1f0d14" } : undefined}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                      idx === current
                        ? "shadow-sm"
                        : "border border-[#f4a7c1]/20 bg-white/5 text-[#f4a7c1]/75 hover:border-[#f4a7c1]/50 hover:text-white"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous card"
                  className="inline-flex items-center gap-1 rounded-full border border-[#f4a7c1]/30 px-3.5 py-1.5 text-xs font-medium text-[#fbd0df] transition-colors hover:bg-[#f4a7c1]/15"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next card"
                  className="inline-flex items-center gap-1 rounded-full bg-[#f4a7c1] px-4 py-1.5 text-xs font-semibold text-[#1f0d14] transition-colors hover:bg-[#f8bdd1]"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
