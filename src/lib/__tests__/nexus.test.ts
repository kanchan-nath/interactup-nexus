import assert from "node:assert/strict";
import test from "node:test";
import {
  CircleMatchInputSchema,
  ProposalInputSchema,
  SpeakSessionInputSchema,
  TeamAuthInputSchema,
} from "../schemas.ts";
import { addProposal, addSpeakSession, computeRankTier } from "../store.ts";

test("computeRankTier enforces non-resetting rank thresholds", () => {
  assert.equal(computeRankTier(1, 70), "Bronze");
  assert.equal(computeRankTier(3, 72), "Silver");
  assert.equal(computeRankTier(7, 78), "Gold");
  assert.equal(computeRankTier(14, 90), "Nexus Vanguard");
});

test("ProposalInputSchema rejects invalid email and short summary", () => {
  const invalid = ProposalInputSchema.safeParse({
    type: "college_immersion",
    organizationName: "NIT Durgapur",
    contactName: "Kanchan",
    email: "not-an-email",
    summary: "Too short",
  });
  assert.equal(invalid.success, false);
});

test("addProposal computes 10% volume tier for 60+ student cohorts", () => {
  const created = addProposal({
    type: "college_immersion",
    organizationName: "NIT Durgapur Demo Cell",
    contactName: "Kanchan Nath",
    email: "kanchan@nitdgp.ac.in",
    cohortSize: 60,
    durationDays: 3,
    summary: "Three-day experiential leadership and mock press immersion cohort.",
  });
  assert.match(created.referenceCode, /^IX-2026-IM\d{4}$/);
  assert.equal(created.estimatedInvestmentInr, 60 * 3 * 2700);
});

test("addSpeakSession pauses streak on pausedDay without resetting", () => {
  const paused = addSpeakSession({
    topic: "AI and authentic human presence",
    durationSeconds: 30,
    mode: "demo-sim",
    wpm: 140,
    fillerWords: 1,
    confidenceScore: 91,
    currentStreakDays: 8,
    pausedDay: true,
  });
  assert.equal(paused.newStreakDays, 8);
  assert.match(paused.certificateId, /^IX-CERT-2026-\d{4}$/);
});

test("CircleMatchInputSchema and TeamAuthInputSchema validate expected payloads", () => {
  assert.equal(
    CircleMatchInputSchema.safeParse({
      profile: "early_founder",
      goal: "startup_cofounder",
      cadence: "weekend_sprint",
    }).success,
    true
  );
  assert.equal(
    TeamAuthInputSchema.safeParse({
      email: "megha@interactup.in",
      passcode: "nexus2026",
      role: "admin_console",
    }).success,
    true
  );
  assert.equal(
    SpeakSessionInputSchema.safeParse({
      topic: "Test",
      durationSeconds: 30,
      mode: "demo-sim",
      wpm: 130,
      fillerWords: 0,
      confidenceScore: 88,
    }).success,
    true
  );
});
