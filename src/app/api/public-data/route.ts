import { NextResponse } from "next/server";
import {
  ANNOUNCEMENTS,
  CAMPUS_NODES,
  COMMITTEE_MEMBERS,
  COMPETITIONS,
  IMPACT_STATS,
  PROGRAMS,
} from "@/lib/data";
import { getStoreSnapshot } from "@/lib/store";

export async function GET() {
  const store = getStoreSnapshot();
  return NextResponse.json({
    data: {
      impactStats: IMPACT_STATS,
      campuses: CAMPUS_NODES,
      programs: PROGRAMS,
      competitions: COMPETITIONS,
      announcements: ANNOUNCEMENTS,
      committee: COMMITTEE_MEMBERS,
      liveTelemetry: {
        peerConnections: store.matchCount,
        recentProposalsCount: store.proposals.length,
        recentSpeakSessionsCount: store.speakSessions.length,
      },
    },
    meta: {
      source: "interactup-nexus-live",
      updatedAt: new Date().toISOString(),
    },
  });
}
