import { z } from "zod";

export const AudienceTypeSchema = z.enum([
  "students",
  "colleges",
  "partners",
  "communities",
]);

export const CircleMatchInputSchema = z.object({
  profile: z.enum([
    "college_student",
    "mba_finance",
    "early_founder",
    "working_pro",
    "creative_artist",
  ]),
  goal: z.enum([
    "conquer_stage_fear",
    "leadership_networking",
    "startup_cofounder",
    "emotional_wellness",
    "career_acceleration",
  ]),
  cadence: z.enum(["weekly_live", "async_micro", "weekend_sprint"]),
});

export const ProposalInputSchema = z.object({
  type: z.enum(["college_immersion", "brand_partner", "startup_pitch", "mind_nutrients"]),
  organizationName: z.string().trim().min(2, "Organization or project name is required").max(120),
  contactName: z.string().trim().min(2, "Contact name is required").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  cohortSize: z.number().int().min(1).max(10000).optional(),
  durationDays: z.number().int().min(1).max(30).optional(),
  budgetTier: z.string().trim().max(80).optional(),
  summary: z.string().trim().min(10, "Please provide a brief 10+ character summary").max(1200),
});

export const SpeakSessionInputSchema = z.object({
  topic: z.string().trim().min(3).max(200),
  durationSeconds: z.number().int().min(5).max(120),
  mode: z.enum(["live-mic", "demo-sim"]),
  wpm: z.number().int().min(40).max(260),
  fillerWords: z.number().int().min(0).max(60),
  confidenceScore: z.number().int().min(0).max(100),
  currentStreakDays: z.number().int().min(0).max(365).default(4),
  pausedDay: z.boolean().default(false),
});

export const TeamAuthInputSchema = z.object({
  email: z.string().trim().email("Valid InteractUp email required"),
  passcode: z.string().trim().min(4, "Passcode must be at least 4 characters").max(64),
  role: z.enum(["committee_member", "admin_console"]).default("committee_member"),
});

export type AudienceType = z.infer<typeof AudienceTypeSchema>;
export type CircleMatchInput = z.infer<typeof CircleMatchInputSchema>;
export type ProposalInput = z.infer<typeof ProposalInputSchema>;
export type SpeakSessionInput = z.infer<typeof SpeakSessionInputSchema>;
export type TeamAuthInput = z.infer<typeof TeamAuthInputSchema>;
