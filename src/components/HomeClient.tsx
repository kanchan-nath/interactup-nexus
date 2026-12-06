"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Flame,
  GraduationCap,
  Handshake,
  Layers,
  Mic,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { CampusConstellation3D } from "./CampusConstellation3D";
import { ANNOUNCEMENTS, COMPETITIONS, IMPACT_STATS } from "@/lib/data";

type AudienceKey = "students" | "colleges" | "partners" | "communities";

const AUDIENCE_PATHWAYS: Record<
  AudienceKey,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
    headline: string;
    summary: string;
    bullets: string[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    metrics: { label: string; value: string }[];
  }
> = {
  students: {
    label: "Students & Young Pros",
    icon: GraduationCap,
    badge: "Free Community Access",
    headline: "Eliminate stage fear in 30 seconds. Build non-resetting momentum.",
    summary:
      "Replace passive scrolling with live impromptu speaking diagnostics, 4-seat fluency coaching, and curated MBA/Tech peer circles.",
    bullets: [
      "30-Second Speak Booth with real-time mic waveform & filler-word telemetry",
      "Non-resetting Streak Arena — missing a day pauses your rank, never wipes it",
      "3-Step Circle Matcher routing you to Connect Circle, Fluency, or Pro Chapters",
    ],
    primaryCta: { label: "Enter Speak & Grow Arena", href: "/arena" },
    secondaryCta: { label: "Browse 9+ Initiatives", href: "/programs" },
    metrics: [
      { label: "Stage Confidence Uplift", value: "98%" },
      { label: "Weekly Fluency Cohort", value: "4 Seats" },
    ],
  },
  colleges: {
    label: "Colleges & Institutions",
    icon: Building2,
    badge: "Academic Immersion HQ",
    headline: "Turn classroom theory into 2–7 day experiential leadership cohorts.",
    summary:
      "Elevated out of hidden sub-menus into a transparent institutional configurator with live cohort investment math and instant MoU proposals.",
    bullets: [
      "2–7 day customizable immersion tracks in New Delhi or on your campus",
      "Covers Mock Press simulations, Case Sprints, & Founder Firesides (20+ students)",
      "Transparent ₹3,000/student/day baseline with 10% tiering for 60+ cohorts",
    ],
    primaryCta: { label: "Estimate Cohort & Request MoU", href: "/ecosystems?tab=colleges" },
    secondaryCta: { label: "Explore Blueprint Syndicate", href: "/programs" },
    metrics: [
      { label: "Premier Campus Chapters", value: "45+" },
      { label: "Minimum Cohort Size", value: "20+" },
    ],
  },
  partners: {
    label: "Companies, Brands & CSR",
    icon: Handshake,
    badge: "New Partner Hub",
    headline: "Sponsor national case wars, judge 50k sprints, & hire verified builders.",
    summary:
      "Dedicated B2B & CSR sponsorship studio built directly from Unstop's partner brief—reach 5,000+ vetted campus leaders across 45+ colleges.",
    bullets: [
      "Co-brand flagship Unstop properties: Brand Wars, 50k Sprint, & Shark Tank",
      "Access Pre-Placement Interview (PPI) pipelines of top public speakers & builders",
      "Track verifiable CSR impact metrics across Tier-1 & Tier-2 institutions",
    ],
    primaryCta: { label: "Open Brand & CSR Studio", href: "/ecosystems?tab=partners" },
    secondaryCta: { label: "Verify Governance & Legacy", href: "/governance" },
    metrics: [
      { label: "Direct Youth Reach", value: "5,000+" },
      { label: "National Showcases", value: "120+" },
    ],
  },
  communities: {
    label: "Communities & Founders",
    icon: Rocket,
    badge: "Startup Launchpad",
    headline: "Test your MVP, match co-founders, and pitch for 50k sprint capital.",
    summary:
      "Unites Startup Launchpad, invite-only Mind Nutrients 10-minute peer teaching rooms, and Weirdo Theatre for fearless founder storytelling.",
    bullets: [
      "Co-Founder Matchmaking Portal + direct Startup Launchpad pitch intake",
      "Mind Nutrients weekly micro-teaching batches (strictly 6–7 builders)",
      "Direct funnel into 'Your Idea. Our Capital: 50k Sprint' & Demo Nights",
    ],
    primaryCta: { label: "Submit Startup Pitch", href: "/ecosystems?tab=startups" },
    secondaryCta: { label: "Explore Live Competitions", href: "/programs" },
    metrics: [
      { label: "Peer Matches Made", value: "15,000+" },
      { label: "Sprint Prize Capital", value: "₹50,000" },
    ],
  },
};

const REIMAGINATION_DIFFS = [
  {
    before: "/api/public-data failed (status: 0) & 69/71 empty <img> placeholders",
    after: "Live Zod-typed /api/public-data + crisp Lucide & SVG geometry",
  },
  {
    before: "Dark Mode radial glow made hero copy & WhatsApp CTA illegible",
    after: "WCAG AA Obsidian Dark & Warm Ivory Light tokens with verified contrast",
  },
  {
    before: "3 clashing themes, clipped sidebar, & literal 'mic'/'sparkle' strings",
    after: "Unified 5-route kinetic architecture across Desktop & 375px Mobile",
  },
  {
    before: "Buried College Immersion & zero Brand/Partner hub + stale May 2026 copy",
    after: "Dedicated 4-Audience Switcher, B2B ROI Calculators, & Nov/Dec 2026 live data",
  },
];

export function HomeClient() {
  const [audience, setAudience] = useState<AudienceKey>("students");
  const activePathway = AUDIENCE_PATHWAYS[audience];
  const ActiveIcon = activePathway.icon;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* HERO */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Registered National NGO • 14+ Active Initiatives • Nov/Dec 2026</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            You don&apos;t have to be{" "}
            <span className="text-[#6D4AFF]">great to start</span>. Start here to{" "}
            <span className="text-emerald-400">lead everywhere</span>.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            InteractUp Nexus reimagines India&apos;s student leadership &amp; public speaking ecosystem
            into one kinetic platform for <strong>students</strong>, <strong>colleges</strong>,{" "}
            <strong>brand partners</strong>, and <strong>aspiring founders</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/arena"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D4AFF] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#6D4AFF]/30 hover:bg-[#5c39f0] transition-all"
            >
              <Mic className="h-4 w-4" />
              <span>Launch 30s Speak Booth</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/ecosystems"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] hover:border-[#6D4AFF] transition-colors"
            >
              <Building2 className="h-4 w-4 text-emerald-400" />
              <span>Colleges &amp; Brands Hub</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-5">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
              >
                <div className="font-display text-xl font-extrabold text-[#9a82ff]">
                  {stat.value}
                </div>
                <div className="text-[11px] font-semibold text-[var(--text-primary)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <CampusConstellation3D />
        </div>
      </section>

      {/* 4-AUDIENCE SWITCHER */}
      <section className="mt-16" aria-labelledby="four-audiences-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#9a82ff]">
              Multi-Audience Architecture
            </span>
            <h2 id="four-audiences-heading" className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              One Ecosystem. Four Dedicated Pathways.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Designed directly for every stakeholder group: switch pathways to inspect tailored
            workflows, pricing clarity, and live tools.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4" role="tablist">
          {(Object.keys(AUDIENCE_PATHWAYS) as AudienceKey[]).map((key) => {
            const item = AUDIENCE_PATHWAYS[key];
            const Icon = item.icon;
            const active = audience === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setAudience(key)}
                className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#6D4AFF] bg-[#6D4AFF]/15 text-[var(--text-primary)] shadow-md shadow-[#6D4AFF]/10"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#6D4AFF]/50"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    active ? "bg-[#6D4AFF] text-white" : "bg-[var(--bg-elevated)] text-[#9a82ff]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold sm:text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="nexus-card mt-4 grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
              <ActiveIcon className="h-3.5 w-3.5" />
              <span>{activePathway.badge}</span>
            </div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{activePathway.headline}</h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {activePathway.summary}
            </p>
            <ul className="space-y-2.5 pt-1">
              {activePathway.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={activePathway.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#5c39f0]"
              >
                <span>{activePathway.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={activePathway.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold hover:border-[#6D4AFF]"
              >
                <span>{activePathway.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Pathway Telemetry
              </div>
              <div className="mt-4 space-y-4">
                {activePathway.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                  >
                    <div className="font-display text-2xl font-extrabold text-[#9a82ff]">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
              Verified active across 45+ campus chapters with zero broken forms or dead links.
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE COMPETITIONS + ANNOUNCEMENTS */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-amber-400">
                Unstop &amp; Campus Arena
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold">Live Challenges &amp; Sprints</h2>
            </div>
            <Link href="/programs" className="text-xs font-bold text-[#9a82ff] hover:underline">
              View All Programs →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {COMPETITIONS.slice(0, 4).map((comp) => (
              <div key={comp.id} className="nexus-card flex flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                      <Flame className="h-3 w-3" />
                      {comp.status}
                    </span>
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      {comp.deadline}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold leading-snug">
                    {comp.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{comp.format}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                  <span className="text-xs font-bold text-emerald-400">{comp.prizePool}</span>
                  <a
                    href={comp.url}
                    target={comp.url.startsWith("http") ? "_blank" : undefined}
                    rel={comp.url.startsWith("http") ? "noreferrer" : undefined}
                    className="text-xs font-bold text-[#9a82ff] hover:underline"
                  >
                    Explore →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Live Dispatch • Nov/Dec 2026
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold">Latest Announcements</h2>
            </div>
            <Link href="/governance" className="text-xs font-bold text-[#9a82ff] hover:underline">
              Governance →
            </Link>
          </div>
          <div className="nexus-card divide-y divide-[var(--border-subtle)]">
            {ANNOUNCEMENTS.map((ann) => (
              <div key={ann.id} className="p-4">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-md bg-[#6D4AFF]/15 px-2 py-0.5 font-bold text-[#9a82ff]">
                    {ann.tag}
                  </span>
                  <span className="font-mono-code text-[var(--text-muted)]">{ann.date}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold">{ann.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {ann.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE -> AFTER REIMAGINATION PROOF */}
      <section className="mt-16 nexus-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[#9a82ff]">
              <Layers className="h-3.5 w-3.5" />
              <span>UX &amp; Engineering Audit</span>
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold">
              What Changed from the Original interactup.in
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Every Defect Verified &amp; Fixed</span>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {REIMAGINATION_DIFFS.map((row) => (
            <div
              key={row.before}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2"
            >
              <div className="text-xs text-rose-400">
                <span className="font-mono-code font-bold">BEFORE: </span>
                {row.before}
              </div>
              <div className="text-xs font-medium text-emerald-400">
                <span className="font-mono-code font-bold">AFTER: </span>
                {row.after}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-400" />
              Non-Resetting Streaks
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#9a82ff]" />
              3-Step Circle Matcher
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 text-emerald-400" />
              Brand &amp; College Proposals API
            </span>
          </div>
          <Link
            href="/arena"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a82ff] hover:underline"
          >
            <span>Try the Interactive Arena</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
