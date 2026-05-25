import { NextRequest, NextResponse } from "next/server";
import { recordRead } from "@/lib/stats";

export async function POST(request: NextRequest) {
  const userId = request.headers.get("x-user-id");
  if (!userId) {
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  }

  const body = (await request.json()) as {
    articleId?: string;
    category?: string;
  };

  if (!body.articleId || !body.category) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  await recordRead(userId, body.articleId, body.category);
  return NextResponse.json({ ok: true });
}
