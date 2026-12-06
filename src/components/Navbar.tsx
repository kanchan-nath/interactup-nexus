"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Compass,
  LogOut,
  Menu,
  Mic,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  UserCheck,
  X,
} from "lucide-react";
import { useNexus, type TeamSession } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "Nexus", icon: Compass },
  { href: "/arena", label: "Speak & Grow", icon: Mic },
  { href: "/ecosystems", label: "Ecosystems", icon: Building2 },
  { href: "/programs", label: "Programs", icon: Trophy },
  { href: "/governance", label: "Governance", icon: ShieldCheck },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, session, setSession } = useNexus();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [email, setEmail] = useState("megha.president@interactup.in");
  const [passcode, setPasscode] = useState("nexus2026");
  const [role, setRole] = useState<"committee_member" | "admin_console">("admin_console");
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPortalOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/team-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, passcode, role }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json?.error?.message ?? "Authentication failed.");
      } else {
        setSession(json.data as TeamSession);
        setPortalOpen(false);
      }
    } catch {
      setAuthError("Network error while reaching Team Portal.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 nexus-glass">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6D4AFF] text-white shadow-lg shadow-[#6D4AFF]/30 transition-transform group-hover:scale-105">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <div className="font-display text-base font-bold tracking-tight">
                INTERACTUP <span className="text-[#6D4AFF]">NEXUS</span>
              </div>
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                National Youth NGO • 45+ Campuses
              </div>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#6D4AFF] text-white shadow-md shadow-[#6D4AFF]/25"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#6D4AFF] transition-colors cursor-pointer"
              title={theme === "dark" ? "Switch to Warm Ivory Light" : "Switch to Obsidian Dark"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[#6D4AFF]" />}
            </button>

            {session ? (
              <div className="hidden sm:flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                <UserCheck className="h-3.5 w-3.5" />
                <span>{session.memberName}</span>
                <button
                  type="button"
                  onClick={() => setSession(null)}
                  aria-label="Sign out"
                  className="ml-1 rounded p-0.5 hover:bg-emerald-500/20 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPortalOpen(true)}
                className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#6D4AFF] transition-colors cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-[#6D4AFF]" />
                <span>Team Portal</span>
              </button>
            )}

            <Link
              href="/arena"
              className="hidden md:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              <Mic className="h-3.5 w-3.5" />
              <span>30s Speak Booth</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${
                      active
                        ? "bg-[#6D4AFF] text-white"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="mt-2 flex gap-2 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setPortalOpen(true);
                  }}
                  className="flex-1 rounded-xl border border-[var(--border-subtle)] px-3 py-2.5 text-xs font-semibold"
                >
                  {session ? `Signed in: ${session.memberName}` : "Team Portal Login"}
                </button>
                <Link
                  href="/arena"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl bg-emerald-500 px-3 py-2.5 text-center text-xs font-bold text-slate-950"
                >
                  30s Speak Booth
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {portalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-portal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setPortalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="team-portal-title" className="font-display text-xl font-bold">
                  Core Committee Portal
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Tenure 2026–2027 governance access. Press Esc to close.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPortalOpen(false)}
                aria-label="Close portal modal"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Access Mode
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole("committee_member")}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      role === "committee_member"
                        ? "border-[#6D4AFF] bg-[#6D4AFF]/15 text-[#9a82ff]"
                        : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                    }`}
                  >
                    Member Portal
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("admin_console")}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      role === "admin_console"
                        ? "border-[#6D4AFF] bg-[#6D4AFF]/15 text-[#9a82ff]"
                        : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                    }`}
                  >
                    Admin Console
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  InteractUp Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm outline-none focus:border-[#6D4AFF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Portal Passcode (Demo pre-filled)
                </label>
                <input
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm outline-none focus:border-[#6D4AFF]"
                />
              </div>

              {authError && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#5c39f0] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Verifying Access..." : "Sign In to Governance Portal"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
