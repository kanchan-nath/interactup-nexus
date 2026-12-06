import { NextResponse } from "next/server";
import { getStoreSnapshot } from "@/lib/store";

export async function GET() {
  const snapshot = getStoreSnapshot();
  return NextResponse.json({
    status: "ok",
    service: "interactup-nexus-api",
    version: "2.0.0",
    timestamp: new Date().toISOString(),
    metrics: {
      activeCampuses: 45,
      totalMatches: snapshot.matchCount,
      proposalsTracked: snapshot.proposals.length,
      speakSessionsLogged: snapshot.speakSessions.length,
    },
  });
}
