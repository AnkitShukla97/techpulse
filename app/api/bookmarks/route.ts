import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import type { Article } from "@/types";

function getUserId(request: NextRequest): string | null {
  return request.headers.get("x-user-id");
}

export async function GET(request: NextRequest) {
  const userId = getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  }

  const bookmarks = await prisma.bookmark.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  const articles: Article[] = bookmarks.map((b) => ({
    id: b.articleId,
    title: b.title,
    description: b.description ?? "",
    url: b.url,
    source: b.source,
    publishedAt: b.publishedAt,
    category: b.category as Article["category"],
  }));

  return NextResponse.json({ bookmarks, articles });
}

export async function POST(request: NextRequest) {
  const userId = getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  }

  const body = (await request.json()) as { article?: Article };
  const article = body.article;
  if (!article?.id) {
    return NextResponse.json({ error: "Invalid article" }, { status: 400 });
  }

  const bookmark = await prisma.bookmark.upsert({
    where: {
      articleId_userId: { articleId: article.id, userId },
    },
    create: {
      articleId: article.id,
      userId,
      title: article.title,
      description: article.description,
      url: article.url,
      source: article.source,
      publishedAt: article.publishedAt,
      category: article.category,
    },
    update: {
      title: article.title,
      description: article.description,
      url: article.url,
      source: article.source,
      publishedAt: article.publishedAt,
      category: article.category,
    },
  });

  return NextResponse.json({ bookmark }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const userId = getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  }

  const articleId = request.nextUrl.searchParams.get("articleId");
  if (!articleId) {
    return NextResponse.json({ error: "Missing articleId" }, { status: 400 });
  }

  await prisma.bookmark.deleteMany({
    where: { articleId, userId },
  });

  return NextResponse.json({ ok: true });
}
