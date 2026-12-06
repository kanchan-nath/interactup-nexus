"use client";

import React, { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

export interface TeamSession {
  authenticated: boolean;
  memberName: string;
  email: string;
  role: "committee_member" | "admin_console";
  tenure: string;
  permissions: string[];
}

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  session: TeamSession | null;
  setSession: (session: TeamSession | null) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_KEY = "interactup_nexus_theme";
const SESSION_KEY = "interactup_nexus_session";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("nexus-store-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("nexus-store-change", callback);
  };
}

function getThemeSnapshot(): Theme {
  const val = window.localStorage.getItem(THEME_KEY);
  return val === "light" ? "light" : "dark";
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

function getSessionSnapshot(): string | null {
  return window.localStorage.getItem(SESSION_KEY);
}

function getSessionServerSnapshot(): string | null {
  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeStorage, getThemeSnapshot, getThemeServerSnapshot);
  const rawSession = useSyncExternalStore(
    subscribeStorage,
    getSessionSnapshot,
    getSessionServerSnapshot
  );
  const [fallbackSession, setFallbackSession] = useState<TeamSession | null>(null);

  let session: TeamSession | null = fallbackSession;
  if (rawSession) {
    try {
      session = JSON.parse(rawSession) as TeamSession;
    } catch {
      session = fallbackSession;
    }
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(THEME_KEY, next);
    document.documentElement.setAttribute("data-theme", next);
    window.dispatchEvent(new Event("nexus-store-change"));
  };

  const setSession = (nextSession: TeamSession | null) => {
    setFallbackSession(nextSession);
    if (nextSession) {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    } else {
      window.localStorage.removeItem(SESSION_KEY);
    }
    window.dispatchEvent(new Event("nexus-store-change"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, session, setSession }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useNexus() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useNexus must be used within ThemeProvider");
  }
  return ctx;
}
