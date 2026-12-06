import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { ProposalInput, SpeakSessionInput } from "./schemas";

export interface StoredProposal extends ProposalInput {
  id: string;
  referenceCode: string;
  estimatedInvestmentInr: number | null;
  status: "Received" | "Under Review";
  createdAt: string;
}

export interface StoredSpeakSession extends SpeakSessionInput {
  id: string;
  certificateId: string;
  rankTier: "Bronze" | "Silver" | "Gold" | "Nexus Vanguard";
  newStreakDays: number;
  createdAt: string;
}

interface StoreState {
  proposals: StoredProposal[];
  speakSessions: StoredSpeakSession[];
  matchCount: number;
}

const STORE_PATH = "/tmp/interactup-nexus-store.json";

const SEED_STATE: StoreState = {
  proposals: [
    {
      id: "prop-seed-1",
      type: "college_immersion",
      organizationName: "SRCC Leadership Cell",
      contactName: "Aarav Mehta",
      email: "placements@srcc-demo.edu.in",
      cohortSize: 45,
      durationDays: 3,
      budgetTier: "₹4,05,000 est.",
      summary: "3-day New Delhi Academic Immersion covering Mock Press, Case Sprint, and Venture Pitching.",
      referenceCode: "IX-2026-IM4501",
      estimatedInvestmentInr: 405000,
      status: "Under Review",
      createdAt: "2026-11-28T09:30:00.000Z",
    },
    {
      id: "prop-seed-2",
      type: "brand_partner",
      organizationName: "FinEdge Labs India",
      contactName: "Riya Kapoor",
      email: "campus@finedge-demo.in",
      cohortSize: 1200,
      budgetTier: "Title Partner (₹75,000)",
      summary: "Co-hosting Brand Wars 2026 campus fintech case challenge across 15+ premier B-schools.",
      referenceCode: "IX-2026-BP1209",
      estimatedInvestmentInr: 75000,
      status: "Received",
      createdAt: "2026-11-29T14:15:00.000Z",
    },
  ],
  speakSessions: [
    {
      id: "spk-seed-1",
      topic: "How AI changes public speaking: why authentic human presence wins now",
      durationSeconds: 30,
      mode: "demo-sim",
      wpm: 138,
      fillerWords: 2,
      confidenceScore: 89,
      currentStreakDays: 6,
      pausedDay: false,
      certificateId: "IX-CERT-2026-8842",
      rankTier: "Gold",
      newStreakDays: 7,
      createdAt: "2026-11-29T18:10:00.000Z",
    },
  ],
  matchCount: 15240,
};

let memoryState: StoreState | null = null;

function loadState(): StoreState {
  if (memoryState) return memoryState;
  try {
    if (existsSync(STORE_PATH)) {
      const raw = readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      memoryState = {
        proposals: Array.isArray(parsed.proposals) ? parsed.proposals : [...SEED_STATE.proposals],
        speakSessions: Array.isArray(parsed.speakSessions) ? parsed.speakSessions : [...SEED_STATE.speakSessions],
        matchCount: typeof parsed.matchCount === "number" ? parsed.matchCount : SEED_STATE.matchCount,
      };
      return memoryState;
    }
  } catch {
    // Fallback cleanly to in-memory seed if disk is read-only
  }
  memoryState = {
    proposals: [...SEED_STATE.proposals],
    speakSessions: [...SEED_STATE.speakSessions],
    matchCount: SEED_STATE.matchCount,
  };
  return memoryState;
}

function persistState(state: StoreState): void {
  memoryState = state;
  try {
    writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    // Serverless environments may restrict writes; in-memory state stays active
  }
}

export function getStoreSnapshot(): StoreState {
  return loadState();
}

export function addProposal(input: ProposalInput): StoredProposal {
  const state = loadState();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const prefixMap: Record<ProposalInput["type"], string> = {
    college_immersion: "IM",
    brand_partner: "BP",
    startup_pitch: "SL",
    mind_nutrients: "MN",
  };

  let estimatedInvestmentInr: number | null = null;
  if (input.type === "college_immersion" && input.cohortSize && input.durationDays) {
    const ratePerDay = input.cohortSize >= 60 ? 2700 : 3000;
    estimatedInvestmentInr = input.cohortSize * input.durationDays * ratePerDay;
  }

  const record: StoredProposal = {
    ...input,
    id: `prop-${Date.now()}`,
    referenceCode: `IX-2026-${prefixMap[input.type]}${suffix}`,
    estimatedInvestmentInr,
    status: "Received",
    createdAt: new Date().toISOString(),
  };

  const updated: StoreState = {
    ...state,
    proposals: [record, ...state.proposals].slice(0, 30),
  };
  persistState(updated);
  return record;
}

export function computeRankTier(streakDays: number, confidenceScore: number): StoredSpeakSession["rankTier"] {
  if (streakDays >= 14 && confidenceScore >= 85) return "Nexus Vanguard";
  if (streakDays >= 7 || confidenceScore >= 85) return "Gold";
  if (streakDays >= 3) return "Silver";
  return "Bronze";
}

export function addSpeakSession(input: SpeakSessionInput): StoredSpeakSession {
  const state = loadState();
  const newStreakDays = input.pausedDay ? input.currentStreakDays : input.currentStreakDays + 1;
  const rankTier = computeRankTier(newStreakDays, input.confidenceScore);
  const certNum = Math.floor(1000 + Math.random() * 9000);

  const record: StoredSpeakSession = {
    ...input,
    id: `spk-${Date.now()}`,
    certificateId: `IX-CERT-2026-${certNum}`,
    rankTier,
    newStreakDays,
    createdAt: new Date().toISOString(),
  };

  const updated: StoreState = {
    ...state,
    speakSessions: [record, ...state.speakSessions].slice(0, 25),
  };
  persistState(updated);
  return record;
}

export function incrementMatchCount(): number {
  const state = loadState();
  const nextCount = state.matchCount + 1;
  persistState({ ...state, matchCount: nextCount });
  return nextCount;
}
