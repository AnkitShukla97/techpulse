import { format, subDays, startOfDay } from "date-fns";
import { prisma } from "@/lib/db";
import type { Category, Stats } from "@/types";
import { CATEGORIES } from "@/types";

const EMPTY_BREAKDOWN = (): Record<Category, number> => ({
  AI: 0,
  Web: 0,
  Mobile: 0,
  Hardware: 0,
  Software: 0,
});

export async function getStatsForUser(userId: string): Promise<Stats> {
  const since = startOfDay(subDays(new Date(), 6));
  const events = await prisma.readEvent.findMany({
    where: { userId, readAt: { gte: since } },
    orderBy: { readAt: "asc" },
  });

  const allTime = await prisma.readEvent.count({ where: { userId } });

  const categoryBreakdown = EMPTY_BREAKDOWN();
  for (const event of events) {
    const cat = event.category as Category;
    if (CATEGORIES.includes(cat)) {
      categoryBreakdown[cat] += 1;
    }
  }

  const weeklyActivity: { day: string; count: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const day = startOfDay(subDays(new Date(), i));
    const next = startOfDay(subDays(new Date(), i - 1));
    const count = events.filter(
      (e) => e.readAt >= day && e.readAt < next,
    ).length;
    weeklyActivity.push({
      day: format(day, "EEE"),
      count,
    });
  }

  return {
    totalRead: allTime,
    categoryBreakdown,
    weeklyActivity,
  };
}

export async function recordRead(
  userId: string,
  articleId: string,
  category: string,
): Promise<void> {
  const recent = await prisma.readEvent.findFirst({
    where: {
      userId,
      articleId,
      readAt: { gte: subDays(new Date(), 1) },
    },
  });
  if (recent) return;

  await prisma.readEvent.create({
    data: { userId, articleId, category },
  });
}
