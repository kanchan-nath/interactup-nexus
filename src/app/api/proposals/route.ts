import { NextResponse } from "next/server";
import { ProposalInputSchema } from "@/lib/schemas";
import { addProposal, getStoreSnapshot } from "@/lib/store";

export async function GET() {
  const store = getStoreSnapshot();
  return NextResponse.json({
    data: store.proposals,
    meta: { count: store.proposals.length },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ProposalInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Please check your proposal details.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const created = addProposal(parsed.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_JSON", message: "Invalid JSON payload." } },
      { status: 400 }
    );
  }
}
