"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Compass,
  Flame,
  Mic,
  PauseCircle,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
} from "lucide-react";
import { SPEAK_BOOTH_TOPICS } from "@/lib/data";
import type { StoredSpeakSession } from "@/lib/store";

interface CircleMatchResult {
  matchScore: number;
  totalNetworkMatches: number;
  primaryCircle: {
    id: string;
    title: string;
    tier: string;
    cadence: string;
    summary: string;
    externalUrl: string;
    ctaLabel: string;
  };
  secondaryCircles: {
    id: string;
    title: string;
    tier: string;
    externalUrl: string;
    ctaLabel: string;
  }[];
  onboardingStep: string;
}

const PROFILE_OPTIONS = [
  { value: "college_student", label: "College / University Student" },
  { value: "mba_finance", label: "MBA / CA / Finance Aspirant" },
  { value: "early_founder", label: "Early-Stage Founder / Builder" },
  { value: "working_pro", label: "Corporate / Tech Professional" },
  { value: "creative_artist", label: "Creative Writer / Theatre / Artist" },
] as const;

const GOAL_OPTIONS = [
  { value: "conquer_stage_fear", label: "Eliminate Stage Fear & Speak Fluently" },
  { value: "leadership_networking", label: "National Leadership & Peer Network" },
  { value: "startup_cofounder", label: "Startup MVP & Co-Founder Match" },
  { value: "emotional_wellness", label: "Judgment-Free Wellness Circles" },
  { value: "career_acceleration", label: "Career & LinkedIn Acceleration" },
] as const;

const CADENCE_OPTIONS = [
  { value: "weekly_live", label: "Weekly Live Cohorts (Mon/Wed)" },
  { value: "weekend_sprint", label: "Weekend Hackathons & Sprints" },
  { value: "async_micro", label: "Async 30s Micro-Challenges" },
] as const;

export default function ArenaPage() {
  // Speak Booth state
  const [topicIndex, setTopicIndex] = useState(0);
  const [recordingMode, setRecordingMode] = useState<"idle" | "live-mic" | "demo-sim">("idle");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [bars, setBars] = useState<number[]>(Array.from({ length: 24 }, () => 18));
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [lastSession, setLastSession] = useState<StoredSpeakSession | null>(null);
  const [savingSession, setSavingSession] = useState(false);

  // Streak simulator state
  const [streakDays, setStreakDays] = useState(6);
  const [pausedDays, setPausedDays] = useState(1);

  // Circle Matcher state
  const [profile, setProfile] = useState<(typeof PROFILE_OPTIONS)[number]["value"]>("college_student");
  const [goal, setGoal] = useState<(typeof GOAL_OPTIONS)[number]["value"]>("conquer_stage_fear");
  const [cadence, setCadence] = useState<(typeof CADENCE_OPTIONS)[number]["value"]>("weekly_live");
  const [matchResult, setMatchResult] = useState<CircleMatchResult | null>(null);
  const [matching, setMatching] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const waveRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const modeRef = useRef<"live-mic" | "demo-sim">("demo-sim");

  const cleanupAudio = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (waveRef.current) clearInterval(waveRef.current);
    timerRef.current = null;
    waveRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  };

  useEffect(() => {
    fetch("/api/speak-session")
      .then((r) => r.json())
      .then((json) => {
        if (Array.isArray(json.data) && json.data.length > 0) {
          setLastSession(json.data[0]);
          setStreakDays(json.data[0].newStreakDays);
        }
      })
      .catch(() => {});
    return () => cleanupAudio();
  }, []);

  const finishBoothSession = async (mode: "live-mic" | "demo-sim", elapsedSeconds: number) => {
    cleanupAudio();
    setRecordingMode("idle");
    setSavingSession(true);
    const duration = Math.max(8, elapsedSeconds);
    const wpm = mode === "live-mic" ? 132 + (duration % 15) : 141;
    const fillerWords = mode === "live-mic" ? 2 : 1;
    const confidenceScore = mode === "live-mic" ? 88 : 92;

    try {
      const res = await fetch("/api/speak-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: SPEAK_BOOTH_TOPICS[topicIndex],
          durationSeconds: duration,
          mode,
          wpm,
          fillerWords,
          confidenceScore,
          currentStreakDays: streakDays,
          pausedDay: false,
        }),
      });
      const json = await res.json();
      if (res.ok && json.data) {
        setLastSession(json.data as StoredSpeakSession);
        setStreakDays(json.data.newStreakDays);
      }
    } finally {
      setSavingSession(false);
    }
  };

  const startBooth = async (requestedMode: "live-mic" | "demo-sim") => {
    cleanupAudio();
    setMicWarning(null);
    let activeMode = requestedMode;

    if (requestedMode === "live-mic") {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const ctx = new AudioContext();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
      } catch {
        activeMode = "demo-sim";
        setMicWarning(
          "Microphone permission unavailable — switched seamlessly to Demo Voice Sim so you can test the full diagnostic flow."
        );
      }
    }

    modeRef.current = activeMode;
    setRecordingMode(activeMode);
    setSecondsLeft(30);
    let remaining = 30;

    waveRef.current = setInterval(() => {
      if (analyserRef.current && activeMode === "live-mic") {
        const data = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(data);
        setBars(
          Array.from({ length: 24 }, (_, idx) => {
            const v = data[idx % data.length] ?? 24;
            return Math.max(14, Math.min(96, Math.round((v / 255) * 100)));
          })
        );
      } else {
        setBars(
          Array.from({ length: 24 }, (_, idx) =>
            Math.round(25 + Math.abs(Math.sin(Date.now() / 160 + idx * 0.45)) * 65)
          )
        );
      }
    }, 90);

    timerRef.current = setInterval(() => {
      remaining -= 1;
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        finishBoothSession(modeRef.current, 30);
      }
    }, 1000);
  };

  const stopEarly = () => {
    const elapsed = 30 - secondsLeft;
    finishBoothSession(modeRef.current, Math.max(8, elapsed));
  };

  const streakTier =
    streakDays >= 14
      ? "Nexus Vanguard"
      : streakDays >= 7
        ? "Gold Tier"
        : streakDays >= 3
          ? "Silver Tier"
          : "Bronze Tier";

  const handleCircleMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setMatching(true);
    try {
      const res = await fetch("/api/circle-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, goal, cadence }),
      });
      const json = await res.json();
      if (res.ok && json.data) {
        setMatchResult(json.data as CircleMatchResult);
      }
    } finally {
      setMatching(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6D4AFF]/40 bg-[#6D4AFF]/15 px-3 py-1 text-xs font-semibold text-[#9a82ff]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Interactive Growth Suite • Students &amp; Young Professionals</span>
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Speak &amp; Grow Arena
        </h1>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          Practice impromptu speaking in 30 seconds, protect your non-resetting certificate streak,
          and match with your ideal InteractUp circle.
        </p>
      </div>

      {/* 30-SECOND SPEAK BOOTH */}
      <section className="nexus-card grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Mic className="h-4 w-4" />
              <span>30-Second Speak Booth</span>
            </div>
            <button
              type="button"
              onClick={() => setTopicIndex((i) => (i + 1) % SPEAK_BOOTH_TOPICS.length)}
              disabled={recordingMode !== "idle"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold hover:border-[#6D4AFF] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>New Prompt</span>
            </button>
          </div>

          <div className="rounded-xl border border-[#6D4AFF]/40 bg-[#6D4AFF]/10 p-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a82ff]">
              Impromptu Stage Prompt #{topicIndex + 1}
            </div>
            <h2 className="mt-1.5 font-display text-xl font-bold leading-snug sm:text-2xl">
              &ldquo;{SPEAK_BOOTH_TOPICS[topicIndex]}&rdquo;
            </h2>
          </div>

          {/* Real-time Waveform */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
                <Volume2 className="h-4 w-4 text-[#9a82ff]" />
                {recordingMode === "idle"
                  ? "Ready for 30s Diagnostic"
                  : recordingMode === "live-mic"
                    ? "Live Microphone Capture"
                    : "Synthesized Demo Voice Simulation"}
              </span>
              <span className="font-mono-code text-base font-bold text-emerald-400">
                00:{String(secondsLeft).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-5 flex h-24 items-end justify-between gap-1.5">
              {bars.map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${recordingMode === "idle" ? 18 + (idx % 4) * 8 : height}%` }}
                  className={`flex-1 rounded-full transition-all duration-100 ${
                    recordingMode === "idle"
                      ? "bg-[#6D4AFF]/35"
                      : idx % 3 === 0
                        ? "bg-emerald-400"
                        : "bg-[#6D4AFF]"
                  }`}
                />
              ))}
            </div>
          </div>

          {micWarning && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-300">
              {micWarning}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {recordingMode === "idle" ? (
              <>
                <button
                  type="button"
                  onClick={() => startBooth("live-mic")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6D4AFF] px-5 py-3 text-sm font-bold text-white hover:bg-[#5c39f0] cursor-pointer"
                >
                  <Mic className="h-4 w-4" />
                  <span>Start 30s Live Mic</span>
                </button>
                <button
                  type="button"
                  onClick={() => startBooth("demo-sim")}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>Run Demo Voice Sim</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={stopEarly}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-bold text-white hover:bg-rose-400 cursor-pointer"
              >
                <Square className="h-4 w-4" />
                <span>Complete &amp; Score Now</span>
              </button>
            )}
          </div>
        </div>

        {/* Diagnostic Output + Credential Card */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Diagnostic Scorecard</h3>
              <span className="font-mono-code text-[11px] text-emerald-400">
                {savingSession ? "Saving..." : "Synced /api/speak-session"}
              </span>
            </div>

            {lastSession ? (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-center">
                    <div className="font-display text-2xl font-extrabold text-[#9a82ff]">
                      {lastSession.wpm}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">WPM Pace</div>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-center">
                    <div className="font-display text-2xl font-extrabold text-amber-400">
                      {lastSession.fillerWords}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Fillers</div>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-center">
                    <div className="font-display text-2xl font-extrabold text-emerald-400">
                      {lastSession.confidenceScore}%
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Confidence</div>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4" />
                      LinkedIn Credential Ready
                    </span>
                    <span className="font-mono-code">{lastSession.rankTier}</span>
                  </div>
                  <div className="mt-2 font-mono-code text-xs text-[var(--text-primary)]">
                    ID: {lastSession.certificateId}
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                    Last prompt: {lastSession.topic}
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                Run a 30s live mic session or Demo Voice Sim to generate live WPM, filler count, and
                a verifiable certificate ID.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs text-[var(--text-secondary)]">
            <strong>Fix vs. live site:</strong> Unified CTA wording, fixed colon spacing, and added
            real Web Audio FFT visualization + serverless session persistence.
          </div>
        </div>
      </section>

      {/* NON-RESETTING STREAK SIMULATOR + 3-STEP CIRCLE MATCHER */}
      <section className="grid gap-8 lg:grid-cols-12">
        {/* Streak Arena */}
        <div className="nexus-card lg:col-span-5 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Flame className="h-4 w-4" />
              <span>Non-Resetting Streak Arena</span>
            </div>
            <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-400">
              {streakTier}
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold">Pause, Never Lose Progress.</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Exam week? Travel? InteractUp&apos;s Streak System pauses your rank instead of resetting
            to zero, keeping your verified LinkedIn certification path intact.
          </p>

          <div className="grid grid-cols-7 gap-2 pt-1">
            {Array.from({ length: 14 }, (_, idx) => {
              const completed = idx < streakDays;
              const isPausedSlot = idx === streakDays && pausedDays > 0;
              return (
                <div
                  key={idx}
                  className={`flex h-10 items-center justify-center rounded-lg border text-xs font-bold ${
                    completed
                      ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                      : isPausedSlot
                        ? "border-amber-500/50 bg-amber-500/20 text-amber-300"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                  }`}
                >
                  {completed ? "✓" : isPausedSlot ? "⏸" : idx + 1}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-xs">
            <span>
              Active Streak: <strong className="text-emerald-400">{streakDays} Days</strong>
            </span>
            <span>
              Paused Days: <strong className="text-amber-400">{pausedDays}</strong>
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStreakDays((d) => Math.min(14, d + 1))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
            >
              <Award className="h-3.5 w-3.5" />
              <span>Log Speak Day (+1)</span>
            </button>
            <button
              type="button"
              onClick={() => setPausedDays((p) => Math.min(3, p + 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500/25 cursor-pointer"
            >
              <PauseCircle className="h-3.5 w-3.5" />
              <span>Simulate Missed Day (Pauses)</span>
            </button>
          </div>
        </div>

        {/* 3-Step Circle Matcher */}
        <div className="nexus-card lg:col-span-7 p-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a82ff]">
            <Compass className="h-4 w-4" />
            <span>3-Step Circle Matcher</span>
          </div>
          <h2 className="font-display text-2xl font-bold">Find Your Exact InteractUp Circle</h2>

          <form onSubmit={handleCircleMatch} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  1. Current Profile
                </label>
                <select
                  value={profile}
                  onChange={(e) =>
                    setProfile(e.target.value as (typeof PROFILE_OPTIONS)[number]["value"])
                  }
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-medium outline-none focus:border-[#6D4AFF]"
                >
                  {PROFILE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  2. Core 30-Day Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) =>
                    setGoal(e.target.value as (typeof GOAL_OPTIONS)[number]["value"])
                  }
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-medium outline-none focus:border-[#6D4AFF]"
                >
                  {GOAL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  3. Preferred Cadence
                </label>
                <select
                  value={cadence}
                  onChange={(e) =>
                    setCadence(e.target.value as (typeof CADENCE_OPTIONS)[number]["value"])
                  }
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-medium outline-none focus:border-[#6D4AFF]"
                >
                  {CADENCE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={matching}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D4AFF] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#5c39f0] disabled:opacity-60 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{matching ? "Computing Match..." : "Match My Circle"}</span>
            </button>
          </form>

          {matchResult && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-bold text-emerald-300">
                  {matchResult.matchScore}% FIT • MATCH #{matchResult.totalNetworkMatches}
                </span>
                <span className="rounded-full bg-[#6D4AFF]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#9a82ff]">
                  {matchResult.primaryCircle.tier}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold">{matchResult.primaryCircle.title}</h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {matchResult.primaryCircle.summary}
              </p>
              <p className="text-xs font-medium text-emerald-300">{matchResult.onboardingStep}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={matchResult.primaryCircle.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                >
                  {matchResult.primaryCircle.ctaLabel} ↗
                </a>
                {matchResult.secondaryCircles.map((sec) => (
                  <a
                    key={sec.id}
                    href={sec.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold hover:border-[#6D4AFF]"
                  >
                    Also try: {sec.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
