"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Film,
  Filter,
  Flame,
  Play,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { COMPETITIONS, GALLERY_REELS, PROGRAMS, type GalleryReel, type ProgramItem } from "@/lib/data";

type TierFilter = "All" | ProgramItem["tier"];
type GalleryFilter = "All Archive" | GalleryReel["category"];

const TIER_STYLES: Record<ProgramItem["tier"], string> = {
  "Free Community": "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  "Invite-Only": "border-amber-500/40 bg-amber-500/15 text-amber-300",
  "Institutional / Paid": "border-[#6D4AFF]/50 bg-[#6D4AFF]/20 text-[#9a82ff]",
};

const REEL_GRADIENTS: Record<GalleryReel["accent"], string> = {
  violet: "from-[#6D4AFF]/35 via-[#161c33] to-[#0f1324]",
  emerald: "from-emerald-500/30 via-[#161c33] to-[#0f1324]",
  amber: "from-amber-500/30 via-[#161c33] to-[#0f1324]",
  sky: "from-sky-500/30 via-[#161c33] to-[#0f1324]",
};

export default function ProgramsPage() {
  const [tierFilter, setTierFilter] = useState<TierFilter>("All");
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("All Archive");
  const [activeReel, setActiveReel] = useState<GalleryReel | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredPrograms =
    tierFilter === "All" ? PROGRAMS : PROGRAMS.filter((p) => p.tier === tierFilter);

  const filteredReels =
    galleryFilter === "All Archive"
      ? GALLERY_REELS
      : GALLERY_REELS.filter((r) => r.category === galleryFilter);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6D4AFF]/40 bg-[#6D4AFF]/15 px-3 py-1 text-xs font-semibold text-[#9a82ff]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Transparent Tiers • Unstop Challenges • Experience Archive</span>
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Programs, Circles &amp; Live Showcases
        </h1>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          Every InteractUp initiative clearly tagged by access tier — eliminating the free-vs-paid
          ambiguity on the legacy portal.
        </p>
      </div>

      {/* 9+ INITIATIVES DIRECTORY */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold flex items-center gap-2">
            <Users className="h-5 w-5 text-emerald-400" />
            <span>Centralized Circle &amp; Cohort Directory</span>
          </h2>
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="mr-1 h-4 w-4 text-[var(--text-muted)]" />
            {(["All", "Free Community", "Invite-Only", "Institutional / Paid"] as TierFilter[]).map(
              (tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    tierFilter === tier
                      ? "bg-[#6D4AFF] text-white"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#6D4AFF]"
                  }`}
                >
                  {tier}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((prog) => (
            <div key={prog.id} className="nexus-card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {prog.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${TIER_STYLES[prog.tier]}`}
                  >
                    {prog.tier}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold">{prog.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {prog.summary}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-3">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>{prog.audience}</span>
                  <span className="font-mono-code">{prog.cadence}</span>
                </div>
                <a
                  href={prog.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-bold hover:border-[#6D4AFF] hover:text-[#9a82ff]"
                >
                  <span>{prog.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPETITIONS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-400" />
            <span>National Competitions &amp; Sprints</span>
          </h2>
        </div>
        <div className="nexus-card overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-5 py-3.5">Competition</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Audience</th>
                <th className="px-5 py-3.5">Rewards</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {COMPETITIONS.map((c) => (
                <tr key={c.id} className="hover:bg-[var(--bg-elevated)]/60">
                  <td className="px-5 py-4">
                    <div className="font-bold text-sm">{c.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{c.format}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                      <Flame className="h-3 w-3" />
                      {c.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">{c.audience}</td>
                  <td className="px-5 py-4 font-semibold text-emerald-400">{c.prizePool}</td>
                  <td className="px-5 py-4 text-right">
                    {c.url.startsWith("/") ? (
                      <Link
                        href={c.url}
                        className="rounded-lg bg-[#6D4AFF] px-3 py-1.5 font-bold text-white"
                      >
                        Open
                      </Link>
                    ) : (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 font-bold hover:border-[#6D4AFF]"
                      >
                        <span>Unstop</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* LIVE EXPERIENCE GALLERY */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold flex items-center gap-2">
            <Film className="h-5 w-5 text-[#9a82ff]" />
            <span>The Live Experience Gallery</span>
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                "All Archive",
                "Leader Talks",
                "Debates & Battles",
                "Reels & Clips",
                "Workshops & Meetups",
              ] as GalleryFilter[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryFilter(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  galleryFilter === cat
                    ? "bg-[#6D4AFF] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredReels.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveReel(reel)}
              className="nexus-card group overflow-hidden text-left transition-transform hover:-translate-y-1 cursor-pointer"
            >
              <div
                className={`relative flex h-40 flex-col justify-between bg-gradient-to-br ${REEL_GRADIENTS[reel.accent]} p-4`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono-code text-white/80">
                  <span>{reel.duration}</span>
                  <span>{reel.views} views</span>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                  <Play className="h-5 w-5 fill-current" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/85">
                  {reel.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-sm font-bold leading-snug">{reel.title}</h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{reel.speaker}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono-code text-[11px] font-bold text-[#9a82ff]">
                  {activeReel.category} • {activeReel.duration}
                </span>
                <h3 id="reel-modal-title" className="mt-1 font-display text-xl font-bold">
                  {activeReel.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel preview"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              className={`flex h-48 items-center justify-center rounded-xl bg-gradient-to-br ${REEL_GRADIENTS[activeReel.accent]} p-6 text-center`}
            >
              <div className="space-y-2">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
                  <Play className="h-6 w-6 fill-current" />
                </div>
                <div className="text-xs font-semibold text-white/90">
                  Featured Showcase • {activeReel.speaker}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <strong>Key Takeaway:</strong> {activeReel.takeaway}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
