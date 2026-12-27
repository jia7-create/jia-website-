"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, Presentation } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

type Slide = {
  tag: string;
  title: string;
  subtitle?: string;
  body: string;
  bullets?: string[];
  credit?: string;
  images: { src: string; alt: string; fit?: "cover" | "contain"; bg?: string }[];
  layout?: "hero" | "single" | "trio";
};

const SLIDES: Slide[] = [
  {
    tag: "01 · Overview & Role",
    title: "TEDx PESU — Contrast in Convergence",
    subtitle: "Branding · Visual Communication · Spatial Design",
    body: "How do conflicting perspectives sharpen one another when they meet on the same stage? For TEDx PESU, I led the visual direction and built a unified design system spanning digital campaigns, campus print, wearable merchandise, and the physical auditorium stage.",
    bullets: [
      "Role: Design Head — Independent digital design and visual direction",
      "Complete digital branding, logo system, and graphic language",
      "Social media creatives, recruitment campaigns, print collateral & merch",
      "Collaboration: Physical stage installation conceptualised & built with Vashini (Co-Head)",
    ],
    images: [
      {
        src: "/assets/projects-screenshots/tedx-pesu.webp",
        alt: "TEDx PESU Contrast in Convergence brand construction sheet",
        fit: "cover",
        bg: "#120608",
      },
    ],
    layout: "hero",
  },
  {
    tag: "02 · Visual Identity",
    title: "Turning the 'X' into a Meeting Point",
    subtitle: "Core Motif & Graphic System",
    body: "The theme 'Contrast in Convergence' lives inside the TEDx 'X' itself. One stroke stays stark, geometric, and solid black; the intersecting stroke carries fluid crimson contour lines weaving through one another—representing distinct voices converging without losing their individual texture.",
    bullets: [
      "High-contrast palette anchored in TEDx Crimson (#E62B1E), pitch black, and warm paper white",
      "Modular wave-line mesh adaptable across dark, light, and red surfaces",
    ],
    images: [
      {
        src: "/assets/projects-screenshots/tedx/motif-x.jpg",
        alt: "TEDx PESU intersecting X motif with contour wave lines",
        fit: "contain",
        bg: "#ffffff",
      },
    ],
    layout: "single",
  },
  {
    tag: "03 · Digital & Recruitment",
    title: "Setting the Tone Before Theme Reveal",
    subtitle: "Recruitment Graphics & Department System",
    body: "Before tickets or speakers were announced, the visual identity had to rally the student body. I designed bold, high-contrast recruitment banners and custom line iconography for all five verticals—Marketing, Content & Curation, Event Management, Video Editing, and Design.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/recruitment.jpg",
        alt: "TEDx PESU We Are Recruiting banner",
        fit: "contain",
        bg: "#000000",
      },
    ],
    layout: "single",
  },
  {
    tag: "04 · Social Media Direction",
    title: "Meet the Team — Auditorium Pixel Series",
    subtitle: "Social Media Creatives",
    body: "Instead of standard headshot templates, I illustrated an 8-bit auditorium grid where rows of red and black theatre seats spell out 'MEET THE TEAM' across a connected Instagram carousel—bringing playfulness and instant feed recognition to our campaign.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/social.jpg",
        alt: "TEDx PESU Meet the Team Instagram pixel series",
        fit: "cover",
        bg: "#f6f6f6",
      },
    ],
    layout: "single",
  },
  {
    tag: "05 · Campus & Print Collateral",
    title: "From 20-Foot Banners to Pocket Guides",
    subtitle: "Signage, Digital Screens & Tri-Fold Brochure",
    body: "Every touchpoint across PES University carried the same sweeping red contour ribbon—from the main entrance arch banner and lobby LED screens down to a tactile tri-fold programme guide introducing speakers, performers, and the theme narrative.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/collateral.jpg",
        alt: "TEDx PESU campus banners, posters, and tri-fold event brochure",
        fit: "cover",
        bg: "#ece7e1",
      },
    ],
    layout: "single",
  },
  {
    tag: "06 · Merchandise & Wearables",
    title: "Identity You Can Wear",
    subtitle: "Crew Jackets, Woven Lanyards & Button Pins",
    body: "To unite the organizing crew and give attendees keepsakes worth holding onto, I extended the flowing linework onto custom 'Design Core' zip jackets, three colorway lanyards (black, crimson, and white), and glossy X-motif button pins.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/lanyards.jpg",
        alt: "TEDx PESU lanyards in three colorways",
        fit: "cover",
        bg: "#111111",
      },
      {
        src: "/assets/projects-screenshots/tedx/pins.jpg",
        alt: "TEDx PESU button badge pins",
        fit: "cover",
        bg: "#1b1b1b",
      },
      {
        src: "/assets/projects-screenshots/tedx/jacket.jpg",
        alt: "TEDx PESU Design Core crew jacket",
        fit: "contain",
        bg: "#ffffff",
      },
    ],
    layout: "trio",
  },
  {
    tag: "07 · Spatial & Stage Design",
    title: "Bringing Convergence Onto the Stage",
    subtitle: "Physical Installation · Built with Vashini (Co-Head)",
    body: "Working hands-on with my Co-Head Vashini, we translated the 2D identity into a multi-tiered red-and-black hourglass sculpture crowned with a dimensional red 'X' and suspended white perspective frames—paired with freestanding 3D TEDxPESU stage letterforms.",
    credit: "Collaborative physical build: Jia Arun & Vashini (Co-Head)",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/stage-duo.jpg",
        alt: "Physical red and black tiered X stage installation",
        fit: "cover",
        bg: "#181010",
      },
      {
        src: "/assets/projects-screenshots/tedx/stage-letters.jpg",
        alt: "Freestanding 3D TEDxPESU stage letterforms",
        fit: "cover",
        bg: "#181010",
      },
      {
        src: "/assets/projects-screenshots/tedx/stage-live.jpg",
        alt: "Speaker live on the TEDx PESU stage",
        fit: "cover",
        bg: "#181010",
      },
    ],
    layout: "trio",
  },
];

function SlideCard({ slide, index, total }: { slide: Slide; index: number; total: number }) {
  const isTrio = slide.layout === "trio" && slide.images.length === 3;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#f4a7c1]/25 bg-[#12070c] shadow-2xl">
      {/* Top slide status bar */}
      <div className="flex items-center justify-between border-b border-[#f4a7c1]/15 bg-[#190910] px-5 py-3 text-xs">
        <span className="font-semibold uppercase tracking-[0.18em] text-[#e62b1e]">
          {slide.tag}
        </span>
        <span className="font-mono text-[#f4a7c1]/65">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Slide body */}
      <div className="grid gap-6 p-5 md:grid-cols-[1.15fr_0.85fr] md:items-center md:p-7">
        {/* Visual pane */}
        {isTrio ? (
          <div className="grid grid-cols-2 gap-2.5">
            <div
              style={{ backgroundColor: slide.images[0].bg }}
              className="col-span-2 aspect-[16/10] overflow-hidden rounded-xl border border-white/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.images[0].src}
                alt={slide.images[0].alt}
                className={`h-full w-full ${slide.images[0].fit === "contain" ? "object-contain p-2" : "object-cover"}`}
              />
            </div>
            {slide.images.slice(1).map((img) => (
              <div
                key={img.src}
                style={{ backgroundColor: img.bg }}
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
        ) : (
          <div
            style={{ backgroundColor: slide.images[0].bg }}
            className="flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.images[0].src}
              alt={slide.images[0].alt}
              className={`h-full w-full ${slide.images[0].fit === "contain" ? "object-contain p-3" : "object-cover"}`}
            />
          </div>
        )}

        {/* Narrative pane */}
        <div className="flex flex-col gap-3.5 text-left">
          {slide.subtitle && (
            <span className="w-fit rounded-full border border-[#e62b1e]/45 bg-[#e62b1e]/15 px-3 py-0.5 text-[11px] font-medium text-[#ff8a80]">
              {slide.subtitle}
            </span>
          )}
          <h5 className="font-display text-xl font-bold leading-snug text-[#fde6ee] md:text-2xl">
            {slide.title}
          </h5>
          <p className="text-sm leading-relaxed text-[#fde6ee]/85">
            {slide.body}
          </p>
          {slide.bullets && (
            <ul className="mt-1 space-y-1.5 text-xs leading-relaxed text-[#f4a7c1]/90">
              {slide.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e62b1e]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {slide.credit && (
            <p className="mt-1 rounded-lg border border-[#f4a7c1]/20 bg-[#f4a7c1]/10 px-3 py-2 text-xs font-medium text-[#fbd0df]">
              {slide.credit}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TedxDeck() {
  const [current, setCurrent] = useState(0);
  const [viewAll, setViewAll] = useState(false);

  const prev = useCallback(() => setCurrent((c) => (c > 0 ? c - 1 : SLIDES.length - 1)), []);
  const next = useCallback(() => setCurrent((c) => (c < SLIDES.length - 1 ? c + 1 : 0)), []);

  useEffect(() => {
    if (viewAll) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewAll, next, prev]);

  return (
    <div className="space-y-5 font-sans">
      {/* Deck controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#f4a7c1]/75">
          {viewAll
            ? "Scrolling through all 7 presentation slides"
            : "Interactive case-study deck · use ← → keys or slide tabs"}
        </p>
        <button
          type="button"
          onClick={() => setViewAll((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#f4a7c1]/35 bg-[#f4a7c1]/10 px-3.5 py-1.5 text-xs font-semibold text-[#fbd0df] transition-colors hover:bg-[#f4a7c1] hover:text-[#1f0d14]"
        >
          {viewAll ? (
            <>
              <Presentation className="h-3.5 w-3.5" />
              Slide-by-Slide View
            </>
          ) : (
            <>
              <LayoutGrid className="h-3.5 w-3.5" />
              View All Slides ({SLIDES.length})
            </>
          )}
        </button>
      </div>

      {viewAll ? (
        <div className="space-y-6">
          {SLIDES.map((s, idx) => (
            <SlideCard key={s.tag} slide={s} index={idx} total={SLIDES.length} />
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
              <SlideCard slide={SLIDES[current]} index={current} total={SLIDES.length} />
            </motion.div>
          </AnimatePresence>

          {/* Slide navigation footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.tag}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                    idx === current
                      ? "bg-[#e62b1e] text-white shadow-[0_0_16px_rgba(230,43,30,0.45)]"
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
                aria-label="Previous slide"
                className="inline-flex items-center gap-1 rounded-full border border-[#f4a7c1]/30 px-3.5 py-1.5 text-xs font-medium text-[#fbd0df] transition-colors hover:bg-[#f4a7c1]/15"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="inline-flex items-center gap-1 rounded-full bg-[#f4a7c1] px-4 py-1.5 text-xs font-semibold text-[#1f0d14] transition-colors hover:bg-[#f8bdd1]"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
