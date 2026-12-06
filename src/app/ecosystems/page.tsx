"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Building2,
  Calculator,
  CheckCircle2,
  Handshake,
  Rocket,
  Send,
  Sparkles,
} from "lucide-react";
import type { StoredProposal } from "@/lib/store";

type HubTab = "colleges" | "partners" | "startups";

const PARTNER_TIERS = [
  {
    id: "title-sprint",
    label: "Title Sponsor — 50k Sprint",
    budget: "₹75,000",
    reach: "5,000+ Student Founders & 45+ Campuses",
    perks: "Jury seat, branded Unstop track, & top-20 PPI shortlist",
  },
  {
    id: "brand-wars",
    label: "Brand Wars Case Partner",
    budget: "₹45,000",
    reach: "2,200+ MBA & UG Strategists",
    perks: "Live product case challenge, brand recall deck, & talent leads",
  },
  {
    id: "csr-chapter",
    label: "CSR Campus Immersion Grant",
    budget: "₹1,20,000",
    reach: "Sponsor 40 underserved students in New Delhi Immersion",
    perks: "Verified NGO impact report + co-branded certificates",
  },
] as const;

function EcosystemsContent() {
  const searchParams = useSearchParams();
  const initialTabParam = searchParams.get("tab");
  const resolvedInitialTab: HubTab =
    initialTabParam === "partners" || initialTabParam === "startups" ? initialTabParam : "colleges";

  const [tab, setTab] = useState<HubTab>(resolvedInitialTab);
  const [cohortSize, setCohortSize] = useState(40);
  const [durationDays, setDurationDays] = useState(4);
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "Public Speaking Lab",
    "Mock Press Simulation",
    "Venture Case Sprint",
  ]);
  const [partnerTier, setPartnerTier] = useState<(typeof PARTNER_TIERS)[number]["id"]>("title-sprint");

  const [orgName, setOrgName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdRef, setCreatedRef] = useState<StoredProposal | null>(null);
  const [proposals, setProposals] = useState<StoredProposal[]>([]);

  useEffect(() => {
    fetch("/api/proposals")
      .then((r) => r.json())
      .then((json) => {
        if (Array.isArray(json.data)) setProposals(json.data);
      })
      .catch(() => {});
  }, []);

  const ratePerStudentDay = cohortSize >= 60 ? 2700 : 3000;
  const estimatedInr = cohortSize * durationDays * ratePerStudentDay;
  const activePartnerTier = PARTNER_TIERS.find((t) => t.id === partnerTier) ?? PARTNER_TIERS[0];

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const typeMap: Record<HubTab, "college_immersion" | "brand_partner" | "startup_pitch"> = {
      colleges: "college_immersion",
      partners: "brand_partner",
      startups: "startup_pitch",
    };

    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: typeMap[tab],
          organizationName: orgName,
          contactName,
          email,
          cohortSize: tab === "colleges" ? cohortSize : undefined,
          durationDays: tab === "colleges" ? durationDays : undefined,
          budgetTier:
            tab === "colleges"
              ? `₹${estimatedInr.toLocaleString("en-IN")} est.`
              : tab === "partners"
                ? `${activePartnerTier.label} (${activePartnerTier.budget})`
                : "Startup Launchpad Pitch",
          summary:
            tab === "colleges"
              ? `${summary} | Modules: ${selectedModules.join(", ")}`
              : summary,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json?.error?.message ?? "Submission failed. Check required fields.");
      } else if (json.data) {
        const created = json.data as StoredProposal;
        setCreatedRef(created);
        setProposals((prev) => [created, ...prev]);
        setOrgName("");
        setContactName("");
        setEmail("");
        setSummary("");
      }
    } catch {
      setErrorMsg("Network error submitting proposal.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Colleges • Brand &amp; CSR Partners • Startup Launchpad</span>
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Ecosystems &amp; Partnerships Hub
        </h1>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          Directly built to replace buried sub-sites and missing B2B flows: configure Academic
          Immersion cohorts, sponsor national case sprints, or pitch your venture.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => setTab("colleges")}
          className={`flex items-center gap-3 rounded-xl border p-4 text-left cursor-pointer ${
            tab === "colleges"
              ? "border-[#6D4AFF] bg-[#6D4AFF]/15"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          }`}
        >
          <Building2 className="h-5 w-5 text-[#9a82ff]" />
          <div>
            <div className="text-sm font-bold">Colleges &amp; Immersion</div>
            <div className="text-xs text-[var(--text-muted)]">2–7 Day Experiential Cohorts</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setTab("partners")}
          className={`flex items-center gap-3 rounded-xl border p-4 text-left cursor-pointer ${
            tab === "partners"
              ? "border-[#6D4AFF] bg-[#6D4AFF]/15"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          }`}
        >
          <Handshake className="h-5 w-5 text-emerald-400" />
          <div>
            <div className="text-sm font-bold">Brands &amp; CSR Partners</div>
            <div className="text-xs text-[var(--text-muted)]">Sponsor Sprints &amp; Hire Talent</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setTab("startups")}
          className={`flex items-center gap-3 rounded-xl border p-4 text-left cursor-pointer ${
            tab === "startups"
              ? "border-[#6D4AFF] bg-[#6D4AFF]/15"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          }`}
        >
          <Rocket className="h-5 w-5 text-amber-400" />
          <div>
            <div className="text-sm font-bold">Startup Launchpad</div>
            <div className="text-xs text-[var(--text-muted)]">MVP Testing &amp; Co-Founder Match</div>
          </div>
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Configurator */}
        <div className="nexus-card lg:col-span-6 p-6 space-y-6">
          {tab === "colleges" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-[#9a82ff]" />
                  Academic Immersion Estimator
                </h2>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                  New Delhi / Campus
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Cohort Size (20–200 Students)</span>
                    <span className="font-mono-code text-[#9a82ff]">{cohortSize} Students</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={200}
                    step={5}
                    value={cohortSize}
                    onChange={(e) => setCohortSize(Number(e.target.value))}
                    className="mt-2 w-full accent-[#6D4AFF]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Immersion Duration (2–7 Days)</span>
                    <span className="font-mono-code text-[#9a82ff]">{durationDays} Days</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={7}
                    step={1}
                    value={durationDays}
                    onChange={(e) => setDurationDays(Number(e.target.value))}
                    className="mt-2 w-full accent-[#6D4AFF]"
                  />
                </div>

                <div>
                  <div className="text-xs font-semibold mb-2">Included Experiential Modules</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Public Speaking Lab",
                      "Mock Press Simulation",
                      "Venture Case Sprint",
                      "Industry Founder Visit",
                    ].map((mod) => {
                      const active = selectedModules.includes(mod);
                      return (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => toggleModule(mod)}
                          className={`rounded-lg border px-3 py-2 text-left text-xs font-medium cursor-pointer ${
                            active
                              ? "border-[#6D4AFF] bg-[#6D4AFF]/15 text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {mod}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4">
                <div className="text-xs font-semibold text-emerald-300">
                  Estimated Institutional Investment
                </div>
                <div className="mt-1 font-display text-3xl font-extrabold">
                  ₹{estimatedInr.toLocaleString("en-IN")}
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  ₹{ratePerStudentDay.toLocaleString("en-IN")} / student / day{" "}
                  {cohortSize >= 60 ? "(10% volume tier applied)" : "(standard tier)"}
                </div>
              </div>
            </>
          )}

          {tab === "partners" && (
            <>
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <Handshake className="h-5 w-5 text-emerald-400" />
                Brand &amp; CSR Partnership Studio
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Select a sponsorship format to preview campus footprint and PPI talent pipeline
                deliverables.
              </p>
              <div className="space-y-3">
                {PARTNER_TIERS.map((tier) => {
                  const active = tier.id === partnerTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setPartnerTier(tier.id)}
                      className={`w-full rounded-xl border p-4 text-left cursor-pointer ${
                        active
                          ? "border-emerald-500 bg-emerald-500/10"
                          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{tier.label}</span>
                        <span className="font-mono-code text-xs font-bold text-emerald-400">
                          {tier.budget}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-[#9a82ff]">{tier.reach}</div>
                      <div className="mt-1 text-xs text-[var(--text-muted)]">{tier.perks}</div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {tab === "startups" && (
            <>
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <Rocket className="h-5 w-5 text-amber-400" />
                Startup Launchpad Guidelines
              </h2>
              <div className="space-y-3 text-xs text-[var(--text-secondary)]">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                  <strong className="text-sm text-[var(--text-primary)]">1. MVP User Testing</strong>
                  <p className="mt-1">
                    Deploy early builds directly to 100+ InteractUp campus testers for structured
                    feedback in 72 hours.
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                  <strong className="text-sm text-[var(--text-primary)]">
                    2. Co-Founder Matchmaking
                  </strong>
                  <p className="mt-1">
                    Pair technical builders with MBA, design, and storytelling leads from our 45+
                    college chapters.
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                  <strong className="text-sm text-[var(--text-primary)]">
                    3. Venture Pitching &amp; 50k Sprint
                  </strong>
                  <p className="mt-1">
                    Top Launchpad cohorts fast-track into &ldquo;Your Idea. Our Capital: 50k
                    Sprint&rdquo; demo nights.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Proposal Intake Form */}
        <div className="nexus-card lg:col-span-6 p-6 space-y-5">
          <h2 className="font-display text-xl font-bold">
            {tab === "colleges"
              ? "Request Official Immersion Proposal"
              : tab === "partners"
                ? "Submit Brand / CSR Partnership Brief"
                : "Submit Startup Launchpad Pitch"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  {tab === "colleges"
                    ? "College / Cell Name"
                    : tab === "partners"
                      ? "Company / Brand Name"
                      : "Startup / Project Name"}
                </label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder={tab === "colleges" ? "e.g., NIT Durgapur EDC" : "e.g., FinEdge India"}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm outline-none focus:border-[#6D4AFF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Point of Contact
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full Name"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm outline-none focus:border-[#6D4AFF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                Official Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.edu"
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm outline-none focus:border-[#6D4AFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                {tab === "startups"
                  ? "Problem, MVP Link & Co-Founder Need"
                  : "Goals & Preferred Timeline"}
              </label>
              <textarea
                rows={4}
                required
                minLength={10}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe your cohort goals, event partnership window, or venture pitch..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm outline-none focus:border-[#6D4AFF]"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-400">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D4AFF] px-5 py-3 text-sm font-bold text-white hover:bg-[#5c39f0] disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? "Generating Reference ID..." : "Submit to InteractUp Desk"}</span>
            </button>
          </form>

          {createdRef && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>Proposal Logged • Ref {createdRef.referenceCode}</span>
              </div>
              <p className="mt-1 text-[var(--text-secondary)]">
                Recorded for {createdRef.organizationName} ({createdRef.budgetTier}).
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Live Proposal Tracker */}
      <section className="nexus-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold">Recent Ecosystem Submissions (Live API)</h2>
          <span className="font-mono-code text-xs text-[var(--text-muted)]">
            GET /api/proposals • {proposals.length} Records
          </span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {proposals.slice(0, 6).map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-code font-bold text-[#9a82ff]">{p.referenceCode}</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                  {p.status}
                </span>
              </div>
              <div className="mt-1.5 text-sm font-bold">{p.organizationName}</div>
              <div className="mt-1 text-[var(--text-muted)] line-clamp-2">{p.summary}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function EcosystemsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[var(--text-muted)]">
          Loading Ecosystems Hub...
        </div>
      }
    >
      <EcosystemsContent />
    </Suspense>
  );
}
