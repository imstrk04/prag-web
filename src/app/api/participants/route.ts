import { NextResponse } from "next/server";
import { getParticipantIds } from "@/lib/data";

export async function GET() {
  try {
    const participants = getParticipantIds();
    return NextResponse.json({ participants });
  } catch (error) {
    console.error("Failed to load participants:", error);
    return NextResponse.json(
      { error: "Failed to load participants" },
      { status: 500 }
    );
  }
}
