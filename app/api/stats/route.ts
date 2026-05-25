import { NextRequest, NextResponse } from "next/server";
import { getStatsForUser } from "@/lib/stats";

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  const stats = await getStatsForUser(userId);
  return NextResponse.json(stats);
}
