import { NextResponse } from "next/server";
import { TeamAuthInputSchema } from "@/lib/schemas";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = TeamAuthInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Enter valid portal credentials.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const { email, role } = parsed.data;
    const displayName = email.split("@")[0].replace(/[._-]/g, " ");
    const formattedName = displayName.charAt(0).toUpperCase() + displayName.slice(1);

    return NextResponse.json({
      data: {
        authenticated: true,
        memberName: formattedName || "Committee Member",
        email,
        role,
        tenure: "2026 – 2027",
        permissions:
          role === "admin_console"
            ? ["governance:write", "proposals:review", "chapters:approve"]
            : ["governance:read", "proposals:view", "streak:verify"],
      },
    });
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_JSON", message: "Invalid JSON payload." } },
      { status: 400 }
    );
  }
}
