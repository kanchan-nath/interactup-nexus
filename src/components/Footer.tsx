"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";

export function Footer() {
  const [apiHealthy, setApiHealthy] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => setApiHealthy(r.ok))
      .catch(() => setApiHealthy(false));
  }, []);

  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6D4AFF] text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-bold">INTERACTUP NEXUS</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              Registered national-level NGO empowering 5,000+ youth across 45+ premier institutions
              through fearless public speaking, wellness circles, academic immersion, and venture sprints.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium">
              <Activity className={`h-3.5 w-3.5 ${apiHealthy ? "text-emerald-400" : "text-amber-400"}`} />
              <span>
                {apiHealthy === null
                  ? "Checking /api/public-data..."
                  : apiHealthy
                    ? "Live API Operational (/api/public-data)"
                    : "Offline Fallback Active"}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Explore Nexus
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/arena" className="text-[var(--text-secondary)] hover:text-[#6D4AFF]">
                  30s Speak Booth & Streaks
                </Link>
              </li>
              <li>
                <Link href="/ecosystems" className="text-[var(--text-secondary)] hover:text-[#6D4AFF]">
                  Colleges & Brand Partners
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-[var(--text-secondary)] hover:text-[#6D4AFF]">
                  9+ Initiatives & Events
                </Link>
              </li>
              <li>
                <Link href="/governance" className="text-[var(--text-secondary)] hover:text-[#6D4AFF]">
                  Core Committee & Legacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Direct Channels
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Official WhatsApp Hub</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918383848516"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[#6D4AFF]"
                >
                  <span>Direct Desk (+91 83838 48516)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[#6D4AFF]"
                >
                  <span>Unstop Nexus Hackathon</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© 2026 InteractUp Community & NGO Ecosystem. Reimagined for InteractUp Nexus.</p>
          <p className="font-mono-code">WCAG AA • Zero Broken Assets • Next.js + Three.js</p>
        </div>
      </div>
    </footer>
  );
}
