"use client";

import React, { useEffect, useState } from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogTitle,
} from "../ui/responsive-dialog";
import { ScrollArea } from "../ui/scroll-area";
import { BOARD_GAMES, BOOKS, READING_NOTE } from "@/data/hobbies";
import { BookOpen, Dices, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type HobbyTab = "reading" | "games";

export default function HobbiesModal() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<HobbyTab>("reading");

  useEffect(() => {
    const onOpenHobby = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail ?? "reading";
      setTab(detail === "reading" ? "reading" : "games");
      setOpen(true);
    };
    window.addEventListener("open-hobby", onOpenHobby);
    return () => window.removeEventListener("open-hobby", onOpenHobby);
  }, []);

  const recentBook = BOOKS.find((b) => b.isRecent) ?? BOOKS[0];
  const libraryBooks = BOOKS.filter((b) => b !== recentBook);

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogContent className="border-zinc-800 bg-zinc-950/95 text-zinc-100 backdrop-blur-xl md:max-w-3xl md:max-h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
        {/* Compact Header & Tab Switcher */}
        <div className="shrink-0 border-b border-zinc-800/80 bg-zinc-950/90 px-6 py-4 md:px-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pr-6">
            <div>
              <ResponsiveDialogTitle className="font-display text-lg md:text-xl font-bold tracking-tight text-zinc-50">
                {tab === "reading" ? "Reading & My Library" : "Board Games I Love"}
              </ResponsiveDialogTitle>
              <ResponsiveDialogDescription className="mt-0.5 text-xs text-zinc-400">
                {tab === "reading"
                  ? "My recent read, bookshelf, and why I keep reading in the age of AI."
                  : "Strategy, deduction, and cooperative favourites on the table."}
              </ResponsiveDialogDescription>
            </div>

            <div className="inline-flex w-fit rounded-full border border-zinc-800 bg-zinc-900/90 p-1">
              <button
                type="button"
                onClick={() => setTab("reading")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                  tab === "reading"
                    ? "bg-[#e8551e] text-white"
                    : "text-zinc-400 hover:text-zinc-100"
                )}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Books ({BOOKS.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("games")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                  tab === "games"
                    ? "bg-[#6e815f] text-white"
                    : "text-zinc-400 hover:text-zinc-100"
                )}
              >
                <Dices className="h-3.5 w-3.5" />
                Board Games ({BOARD_GAMES.length})
              </button>
            </div>
          </div>
        </div>

        {/* Fitted Content Body */}
        <ScrollArea className="flex-1" type="auto" data-lenis-prevent>
          <div className="px-6 py-5 md:px-7 md:py-6">
            {tab === "reading" ? (
              <div className="space-y-4">
                {/* Personal note on reading & AI */}
                <div className="rounded-xl border border-[#f4a7c1]/30 bg-gradient-to-br from-[#f4a7c1]/12 via-zinc-900/80 to-zinc-950 px-4 py-3.5">
                  <div className="mb-1 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f4a7c1]">
                    <Sparkles className="h-3 w-3" />
                    Why I Keep Reading
                  </div>
                  <p className="text-xs md:text-sm leading-relaxed text-zinc-200">
                    &ldquo;{READING_NOTE}&rdquo;
                  </p>
                </div>

                {/* Most Recent Read */}
                <div className="flex items-center gap-3.5 rounded-xl border border-[#e8551e]/45 bg-[#e8551e]/10 px-4 py-3">
                  <div
                    className="flex h-11 w-9 shrink-0 items-center justify-center rounded-md shadow-inner"
                    style={{ backgroundColor: recentBook.spineColor }}
                  >
                    <BookOpen className="h-4 w-4 text-[#fff8f0]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#e8551e] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white">
                        Most Recent Read
                      </span>
                      <h5 className="font-display text-sm md:text-base font-bold text-zinc-50">
                        {recentBook.title}
                      </h5>
                    </div>
                    <p className="text-xs text-zinc-300">{recentBook.author}</p>
                  </div>
                </div>

                {/* Rest of the Library — compact 3-column grid so all 10 fit at a glance */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      My Library
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {libraryBooks.length} more on my shelf
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                    {libraryBooks.map((book) => (
                      <div
                        key={book.title}
                        className="flex items-center gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/55 px-3 py-2 transition-colors hover:border-zinc-700"
                      >
                        <span
                          aria-hidden
                          className="h-7 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: book.spineColor }}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-zinc-100" title={book.title}>
                            {book.title}
                          </p>
                          <p className="truncate text-[11px] text-zinc-400">
                            {book.author}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* All 5 Board Games fitted cleanly in one view */
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {BOARD_GAMES.map((game) => (
                  <div
                    key={game.id}
                    className="flex flex-col gap-2.5 rounded-xl border border-zinc-800/90 bg-zinc-900/55 p-3.5 transition-colors hover:border-[#f4a7c1]/50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg shadow-md"
                        style={{ backgroundColor: game.color }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={game.icon}
                          alt={game.title}
                          width={26}
                          height={26}
                          className="h-6 w-6 object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <h5 className="font-display text-sm font-bold text-zinc-50">
                          {game.title}
                        </h5>
                        <p className="truncate text-[10px] font-medium text-[#f4a7c1]">
                          {game.tag}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-300">
                      {game.blurb}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
}
