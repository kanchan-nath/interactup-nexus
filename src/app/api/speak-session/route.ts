import { NextResponse } from "next/server";
import { SpeakSessionInputSchema } from "@/lib/schemas";
import { addSpeakSession, getStoreSnapshot } from "@/lib/store";

export async function GET() {
  const store = getStoreSnapshot();
  return NextResponse.json({
    data: store.speakSessions,
    meta: { count: store.speakSessions.length },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = SpeakSessionInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Invalid speak session metrics.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const saved = addSpeakSession(parsed.data);
    return NextResponse.json({ data: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_JSON", message: "Invalid JSON payload." } },
      { status: 400 }
    );
  }
}
