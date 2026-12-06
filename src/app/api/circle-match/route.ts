import { NextResponse } from "next/server";
import { PROGRAMS } from "@/lib/data";
import { CircleMatchInputSchema } from "@/lib/schemas";
import { incrementMatchCount } from "@/lib/store";

const GOAL_PROGRAM_MAP: Record<string, string[]> = {
  conquer_stage_fear: ["fluency-coaching", "weirdo-theatre", "whatsapp-official"],
  leadership_networking: ["blueprint-syndicate", "pro-mba", "linkedin-branding"],
  startup_cofounder: ["mind-nutrients", "pro-non-mba", "blueprint-syndicate"],
  emotional_wellness: ["connect-circle", "whatsapp-official", "weirdo-theatre"],
  career_acceleration: ["pro-mba", "pro-non-mba", "linkedin-branding"],
};

const PROFILE_PROGRAM_BOOST: Record<string, string> = {
  college_student: "fluency-coaching",
  mba_finance: "pro-mba",
  early_founder: "mind-nutrients",
  working_pro: "pro-non-mba",
  creative_artist: "weirdo-theatre",
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = CircleMatchInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Invalid Circle Matcher preferences.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const { profile, goal, cadence } = parsed.data;
    const targetIds = GOAL_PROGRAM_MAP[goal] ?? ["whatsapp-official", "connect-circle"];
    const boostId = PROFILE_PROGRAM_BOOST[profile];

    const orderedIds = Array.from(new Set([boostId, ...targetIds]));
    const recommended = orderedIds
      .map((id) => PROGRAMS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 3);

    const totalMatches = incrementMatchCount();

    const cadenceAdvice =
      cadence === "weekly_live"
        ? "Join the Mon/Wed live peer slots and claim your first Streak Arena day."
        : cadence === "weekend_sprint"
          ? "Pair your circle with weekend Unstop sprints and 30s Speak Booth drills."
          : "Complete 3 micro-prompts a week in Speak Booth without losing your paused streak.";

    return NextResponse.json({
      data: {
        matchScore: 96,
        totalNetworkMatches: totalMatches,
        primaryCircle: recommended[0],
        secondaryCircles: recommended.slice(1),
        onboardingStep: cadenceAdvice,
      },
    });
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_JSON", message: "Invalid JSON request body." } },
      { status: 400 }
    );
  }
}
