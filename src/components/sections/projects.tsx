"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ResponsiveDialog, ResponsiveDialogContent, ResponsiveDialogTitle } from "../ui/responsive-dialog";
import { ScrollArea } from "../ui/scroll-area";
import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const HOOKS: Record<string, [string, string]> = {
  "tedx-pesu": [
    "Contrast in Convergence — branding, campaigns, merch, and stage design.",
    "Design Head · Independent digital design & visual direction (+ stage installation with Vashini)",
  ],
  "learning-street": ["Revision that feels like playing on the street.", "UX/UI and interaction design (solo)"],
  "mission-pluto": ["Pluto is missing. Find it.", "Experience design, print field-guides, and laser setup"],
  hostell: ["A home away from home, in one app.", "Slot booking, laundry updates & Firebase backend sync"],
  pawtrack: ["From street rescue to forever home.", "Medicare research & automatic hardware-to-computer sync"],
  "namma-metro": ["One app for the whole commute.", "Offline real-time navigation & haptic stop alerts"],
};

const COVER_BG: Record<string, string> = {
  "tedx-pesu": "#c8102e",
  "learning-street": "#FFF9D5",
  "mission-pluto": "#030303",
  hostell: "#F8F8FA",
  pawtrack: "#FAF9F5",
  "namma-metro": "#F6EEE7",
};

// One typeface and colour per book, like a real shelf.
type Look = {
  color: string; ink: string; font: string; size: number;
  italic?: boolean; upper?: boolean; h: number; t: number;
};
const LOOKS: Record<string, Look> = {
  "tedx-pesu": { color: "#e62b1e", ink: "#fff5f5", font: "var(--font-archivo)", size: 25, upper: true, h: 315, t: 68 },
  "learning-street": { color: "#f4efe6", ink: "#2a1620", font: "var(--font-playfair)", size: 28, italic: true, h: 290, t: 70 },
  "mission-pluto": { color: "#101010", ink: "#f4a9c4", font: "var(--font-bebas)", size: 40, upper: true, h: 325, t: 66 },
  hostell: { color: "#e8927c", ink: "#26120f", font: "var(--font-archivo)", size: 24, upper: true, h: 270, t: 70 },
  pawtrack: { color: "#f4a9c4", ink: "#2a1620", font: "var(--font-display)", size: 22, h: 300, t: 66 },
  "namma-metro": { color: "#a6bc93", ink: "#1b2616", font: "var(--font-syne)", size: 19, h: 305, t: 68 },
};
const FALLBACK: Look = { color: "#f4a9c4", ink: "#2a1620", font: "var(--font-display)", size: 24, h: 280, t: 64 };

const D = 200; // page width (depth of each book)
const GAP = 12;
const shade = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, black)`;

const vertical: React.CSSProperties = { writingMode: "vertical-rl", transform: "rotate(180deg)" };

// A standing book, built from six real 3D faces, laid out on an isometric floor.
const Book = ({
  project, index, x, active, onPick,
}: {
  project: Project; index: number; x: number; active: boolean; onPick: () => void;
}) => {
  const l = LOOKS[project.id] ?? FALLBACK;
  const { t: T, h: H } = l;
  const face: React.CSSProperties = { position: "absolute" };
  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title}`}
      aria-pressed={active}
      onClick={onPick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick()}
      animate={{ y: active ? 115 : 0, z: active ? 32 : 0 }}
      whileHover={{ z: 32, y: active ? 115 : 18 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ position: "absolute", left: x, top: 0, width: T, height: D, transformStyle: "preserve-3d", cursor: "pointer" }}
    >
      {/* floor shadow */}
      <div style={{ ...face, left: 6, top: 10, width: T + 18, height: D, background: "rgba(0,0,0,.55)", filter: "blur(8px)", transform: "translateZ(-1px)" }} />

      {/* top: the page block, with its edge lines */}
      <div
        style={{
          ...face, inset: 0, transform: `translateZ(${H}px)`,
          background: `linear-gradient(to right, ${shade(l.color, 70)} 0 5px, transparent 5px calc(100% - 5px), ${shade(l.color, 70)} calc(100% - 5px)), repeating-linear-gradient(to right, #fbf6ee 0 4px, #b9ad9c 4px 5px)`,
        }}
      />
      {/* south: the spine, facing us */}
      <div
        style={{
          ...face, left: 0, top: D - H, width: T, height: H, transformOrigin: "bottom", transform: "rotateX(-90deg)",
          background: l.color, color: l.ink, boxShadow: "inset -3px 0 0 rgba(0,0,0,.12), inset 3px 0 0 rgba(255,255,255,.18)",
        }}
      >
        <div className="flex h-full w-full flex-col items-center justify-between pb-2 pt-4">
          <div className="flex items-start gap-1.5 overflow-hidden px-1" style={{ height: H - 56 }}>
            <span
              style={{
                ...vertical, fontFamily: l.font, fontSize: l.size, fontStyle: l.italic ? "italic" : "normal",
                textTransform: l.upper ? "uppercase" : "none", lineHeight: 1, whiteSpace: "nowrap",
              }}
            >
              {project.title}
            </span>
            <span style={{ ...vertical, fontSize: 10, letterSpacing: ".06em", opacity: 0.8, whiteSpace: "nowrap", fontFamily: "var(--font-sans)" }}>
              {project.category}
            </span>
          </div>
          <div className="w-full border-t text-center text-xl font-bold leading-none" style={{ borderColor: l.ink + "55", paddingTop: 8, fontFamily: l.font }}>
            {index + 1}
          </div>
        </div>
      </div>
      {/* north: back of the spine */}
      <div style={{ ...face, left: 0, top: 0, width: T, height: H, transformOrigin: "top", transform: "rotateX(90deg)", background: shade(l.color, 72) }} />
      {/* east: the front cover */}
      <div style={{ ...face, left: T - H, top: 0, width: H, height: D, transformOrigin: "right", transform: "rotateY(90deg)", background: shade(l.color, 82), boxShadow: "inset 0 0 0 5px rgba(0,0,0,.14)" }} />
      {/* west: the other cover */}
      <div style={{ ...face, left: 0, top: 0, width: H, height: D, transformOrigin: "left", transform: "rotateY(-90deg)", background: shade(l.color, 66) }} />
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [active, setActive] = useState<number | null>(null);
  const [opened, setOpened] = useState<Project | null>(null);

  // Project keys on the 3D keyboard still work.
  useEffect(() => {
    const show = (e: Event) => {
      const i = projects.findIndex((p) => p.id === (e as CustomEvent).detail);
      if (i >= 0) { setActive(i); setOpened(projects[i]); }
    };
    window.addEventListener("open-project", show);
    return () => window.removeEventListener("open-project", show);
  }, []);

  // x offsets along the shelf
  const xs: number[] = [];
  let run = 0;
  projects.forEach((p) => { xs.push(run); run += (LOOKS[p.id] ?? FALLBACK).t + GAP; });
  const shelfW = run - GAP;
  const current = active !== null ? projects[active] : null;
  const look = current ? LOOKS[current.id] ?? FALLBACK : FALLBACK;

  return (
    <SectionWrapper id="projects" className="relative overflow-x-clip px-4 pb-24">
      {/* dark stage with the pink stitch pattern still visible on top */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-gradient-to-b from-transparent via-[#090306]/85 via-10% to-[#090306]/90" />
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 opacity-90"
        style={{ backgroundImage: 'url("/assets/pattern.svg?v=pink3")' }}
      />
      <div className="relative mx-auto max-w-5xl text-white">
        <SectionHeader id="projects" title="Projects" className="static mb-2 pt-14" />
        <p className="mb-1 text-center text-sm text-[#f4a7c1]/80">
          {current ? "Pick another book, or close this one" : "Pick a book off the shelf"}
        </p>

        {/* isometric shelf */}
        <div className="relative mx-auto mt-10 h-[480px] w-full origin-top scale-[0.62] sm:scale-[0.85] md:mt-14 md:h-[510px] md:scale-100 -mb-[145px] sm:-mb-[50px] md:-mb-10">
          <div
            className="absolute left-1/2 top-[69%]"
            style={{ transformStyle: "preserve-3d", transform: `rotateX(58deg) rotateZ(-42deg) translate(${-shelfW / 2}px, ${-D / 2}px)` }}
          >
            {/* floor perspective grid + stitch pattern on top */}
            <div
              style={{
                position: "absolute", left: -280, top: -260, width: shelfW + 560, height: D + 560,
                backgroundImage:
                  'url("/assets/pattern.svg?v=pink3"), linear-gradient(rgba(244,167,193,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(244,167,193,.22) 1px, transparent 1px)',
                backgroundSize: "296px 296px, 44px 44px, 44px 44px",
                maskImage: "radial-gradient(closest-side, #000 58%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(closest-side, #000 58%, transparent 100%)",
              }}
            />
            {projects.map((p, i) => (
              <Book
                key={p.id}
                project={p}
                index={i}
                x={xs[i]}
                active={active === i}
                onPick={() => setActive(active === i ? null : i)}
              />
            ))}
          </div>
        </div>

        {/* the open book — subtle frosted overlapping-image card springing out from the shelf */}
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: -135, scale: 0.42, rotateX: 24 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: -95, scale: 0.46, rotateX: 18 }}
              transition={{ type: "spring", stiffness: 165, damping: 21 }}
              className="relative z-10 mx-auto -mt-2 max-w-4xl md:pl-12"
              style={{ perspective: 1800, transformOrigin: "top center" }}
            >
              <div className="relative flex flex-col items-center gap-6 rounded-3xl border border-[#f4a7c1]/20 bg-[#0d0509]/55 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md md:flex-row md:gap-10 md:py-8 md:pr-14 md:pl-0">
                {/* Overlapping cover image extending past the left edge of the card */}
                <motion.div
                  initial={{ rotateY: -80, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -50, opacity: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ transformOrigin: "right center", background: COVER_BG[current.id] ?? "#080306" }}
                  className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl border border-[#f4a7c1]/25 shadow-[0_20px_50px_rgba(0,0,0,0.55)] md:-ml-12 md:w-[46%]"
                >
                  <img
                    src={current.src}
                    alt={current.title}
                    className={`h-full w-full ${
                      current.id === "learning-street"
                        ? "object-cover object-right-top scale-[1.03]"
                        : current.id === "hostell"
                          ? "object-contain p-1"
                          : "object-cover object-center"
                    }`}
                  />
                </motion.div>

                {/* Text column */}
                <motion.div
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="flex flex-1 flex-col gap-3.5 text-left"
                >
                  <h3
                    className="text-4xl leading-[0.98] text-[#f4a7c1] md:text-5xl"
                    style={{ fontFamily: look.font, fontStyle: look.italic ? "italic" : "normal", textTransform: look.upper ? "uppercase" : "none" }}
                  >
                    {current.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#fde6ee]/95 md:text-lg">
                    {(HOOKS[current.id] ?? [""])[0]}
                  </p>
                  <p className="text-sm text-[#f4a7c1]/80">
                    My part: {(HOOKS[current.id] ?? ["", ""])[1]}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-5">
                      <button
                        onClick={() => setOpened(current)}
                        className="rounded-full bg-[#f4a7c1] px-6 py-2.5 text-sm font-semibold text-[#1f0d14] shadow-[0_8px_24px_rgba(244,167,193,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#f8bdd1]"
                      >
                        {current.id === "tedx-pesu" ? "Open presentation deck →" : "Read case study →"}
                      </button>
                    <button onClick={() => setActive(null)} className="text-xs text-[#f4a7c1]/65 transition-colors hover:text-[#f4a7c1]">
                      Close book ×
                    </button>
                  </div>
                </motion.div>

                {/* Subtle vertical pagination dots along the right edge, matching the reference */}
                <div className="hidden flex-col items-center gap-2 md:absolute md:right-5 md:top-1/2 md:flex md:-translate-y-1/2">
                  {projects.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={`Show ${p.title}`}
                      onClick={() => setActive(i)}
                      className={`w-1.5 rounded-full transition-all duration-300 ${
                        i === active
                          ? "h-6 bg-[#f4a7c1]"
                          : "h-1.5 bg-[#f4a7c1]/30 hover:bg-[#f4a7c1]/65"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ResponsiveDialog open={!!opened} onOpenChange={(o: boolean) => !o && setOpened(null)}>
        <ResponsiveDialogContent className="border-[#f4a7c1]/35 bg-[#0a0407] text-[#fde6ee] md:max-w-4xl md:h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0">
          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-8 py-8">
              <ResponsiveDialogTitle className="mb-6 text-2xl font-bold text-[#f4a7c1]">
                {opened?.title}
              </ResponsiveDialogTitle>
              {opened?.content}
              {opened?.live && (
                <a
                  href={opened.live}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block text-[#f4a7c1] underline underline-offset-4 hover:text-[#fbd0df]"
                >
                  Full case study on Behance
                </a>
              )}
            </div>
          </ScrollArea>
        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </SectionWrapper>
  );
};

export default ProjectsSection;
