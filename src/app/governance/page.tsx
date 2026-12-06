"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  Megaphone,
  Mic,
  ShieldCheck,
  Sliders,
  Sparkles,
  Users,
} from "lucide-react";
import { ANNOUNCEMENTS, COMMITTEE_MEMBERS, IMPACT_STATS } from "@/lib/data";

const FOUNDATION_PILLARS = [
  {
    icon: Mic,
    title: "Fearless Expression",
    detail: "120+ live debates, mock press panels, and 30s speak booths across India.",
  },
  {
    icon: HeartHandshake,
    title: "Authentic Peer Wellness",
    detail: "10–12 peer Connect Circles breaking campus isolation with zero judgment.",
  },
  {
    icon: GraduationCap,
    title: "Experiential Immersion",
    detail: "Bridging classroom theory and industry leadership across 45+ institutions.",
  },
  {
    icon: Award,
    title: "Verified Credentials",
    detail: "Non-resetting Streak Arena & LinkedIn-verifiable leadership certificates.",
  },
] as const;

export default function GovernancePage() {
  const [selectedMemberId, setSelectedMemberId] = useState(COMMITTEE_MEMBERS[0].id);

  // Governance & Demerit Sandbox state
  const [simAttendance, setSimAttendance] = useState(92);
  const [simDeliverables, setSimDeliverables] = useState(90);
  const [simDemerits, setSimDemerits] = useState(0);

  const selectedMember =
    COMMITTEE_MEMBERS.find((m) => m.id === selectedMemberId) ?? COMMITTEE_MEMBERS[0];

  const governanceStanding =
    simDemerits >= 3 || simAttendance < 75
      ? {
          status: "Tenure Review / Probation",
          color: "text-rose-400 border-rose-500/40 bg-rose-500/10",
          note: "3+ demerits or <75% attendance triggers executive review under 2026–27 Bylaws.",
        }
      : simDemerits >= 1 || simDeliverables < 85
        ? {
            status: "Advisory Warning",
            color: "text-amber-400 border-amber-500/40 bg-amber-500/10",
            note: "Eligible for active duties; 14-day deliverable recovery sprint recommended.",
          }
        : {
            status: "Good Standing • Verified",
            color: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
            note: "Qualifies for National Leadership Recommendation & Tenure Honor Roll.",
          };

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6D4AFF]/40 bg-[#6D4AFF]/15 px-3 py-1 text-xs font-semibold text-[#9a82ff]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>National Core Committee • Tenure 2026–2027</span>
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Governance, Legacy &amp; Impact
        </h1>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          Transparent student leadership accountability, custom monogram identities (zero broken
          PNGs), and verified NGO impact milestones.
        </p>
      </div>

      {/* NATIONAL CORE COMMITTEE + GOVERNANCE SANDBOX */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-[#9a82ff]" />
              <span>National Core Committee (10 Leaders)</span>
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {COMMITTEE_MEMBERS.map((member) => {
              const active = member.id === selectedMember.id;
              const initials = member.name.slice(0, 2).toUpperCase();
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => {
                    setSelectedMemberId(member.id);
                    setSimAttendance(member.attendanceScore);
                    setSimDeliverables(member.deliverableScore);
                    setSimDemerits(member.demerits);
                  }}
                  className={`flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#6D4AFF] bg-[#6D4AFF]/15"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#6D4AFF]/50"
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6D4AFF] to-emerald-500 font-display text-sm font-extrabold text-white">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold truncate">
                        {member.name}
                      </span>
                      <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                        {member.city}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#9a82ff]">{member.role}</div>
                    <div className="truncate text-[11px] text-[var(--text-muted)]">{member.wing}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Leader + Demerit Governance Sandbox */}
        <div className="nexus-card lg:col-span-5 p-6 space-y-6">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[11px] text-emerald-400">
                Tenure {selectedMember.tenure}
              </span>
              <span className="text-xs text-[var(--text-muted)]">{selectedMember.city}</span>
            </div>
            <h3 className="mt-1 font-display text-xl font-bold">
              {selectedMember.name} — {selectedMember.role}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#9a82ff]">{selectedMember.wing}</p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {selectedMember.bio}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Sliders className="h-4 w-4" />
              <span>Committee &amp; Demerit Governance Sandbox</span>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Chapter Attendance</span>
                <span className="font-mono-code font-bold">{simAttendance}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                value={simAttendance}
                onChange={(e) => setSimAttendance(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#6D4AFF]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Deliverable SLA Score</span>
                <span className="font-mono-code font-bold">{simDeliverables}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                value={simDeliverables}
                onChange={(e) => setSimDeliverables(Number(e.target.value))}
                className="mt-1.5 w-full accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Active Demerits (0–4)</span>
                <span className="font-mono-code font-bold">{simDemerits}</span>
              </div>
              <input
                type="range"
                min={0}
                max={4}
                step={1}
                value={simDemerits}
                onChange={(e) => setSimDemerits(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-500"
              />
            </div>

            <div className={`rounded-xl border p-4 text-xs ${governanceStanding.color}`}>
              <div className="flex items-center gap-2 font-bold">
                {simDemerits >= 3 || simAttendance < 75 ? (
                  <AlertTriangle className="h-4 w-4" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                <span>{governanceStanding.status}</span>
              </div>
              <p className="mt-1 text-[var(--text-secondary)]">{governanceStanding.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT & BRAND LEGACY (CLEAN VECTOR ICONS - NO RAW ICON STRINGS) */}
      <section className="nexus-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>National Impact &amp; Brand Legacy</span>
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold">
              Built for Measurable Youth Outcomes
            </h2>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {IMPACT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
            >
              <div className="font-display text-2xl font-extrabold text-[#9a82ff]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-bold">{stat.label}</div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{stat.detail}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDATION_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6D4AFF]/20 text-[#9a82ff]">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="font-display text-sm font-bold">{pillar.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">{pillar.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ANNOUNCEMENTS ARCHIVE */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-amber-400" />
          <span>Announcements &amp; Newsletters (Nov/Dec 2026)</span>
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {ANNOUNCEMENTS.map((ann) => (
            <div key={ann.id} className="nexus-card p-5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-md bg-[#6D4AFF]/15 px-2.5 py-0.5 font-bold text-[#9a82ff]">
                  {ann.tag}
                </span>
                <span className="font-mono-code text-[var(--text-muted)]">{ann.date}</span>
              </div>
              <h3 className="font-display text-base font-bold">{ann.title}</h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{ann.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
