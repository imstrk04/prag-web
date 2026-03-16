import { NextResponse } from "next/server";
import { getProfile } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const profile = getProfile(id);
    if (!profile) {
      return NextResponse.json(
        { error: `Profile not found for ${id}` },
        { status: 404 }
      );
    }
    return NextResponse.json({ profile });
  } catch (error) {
    console.error("Failed to load profile:", error);
    return NextResponse.json(
      { error: "Failed to load profile" },
      { status: 500 }
    );
  }
}
