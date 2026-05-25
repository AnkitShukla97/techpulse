"use client";

import { useEffect, useState } from "react";
import type { Stats } from "@/types";
import { StatsChart } from "@/components/StatsChart";
import { getUserId } from "@/lib/user-id";
import { CATEGORIES } from "@/types";
import { CATEGORY_COLORS } from "@/lib/utils";

const emptyStats: Stats = {
  totalRead: 0,
  categoryBreakdown: {
    AI: 0,
    Web: 0,
    Mobile: 0,
    Hardware: 0,
    Software: 0,
  },
  weeklyActivity: [
    { day: "Mon", count: 0 },
    { day: "Tue", count: 0 },
    { day: "Wed", count: 0 },
    { day: "Thu", count: 0 },
    { day: "Fri", count: 0 },
    { day: "Sat", count: 0 },
    { day: "Sun", count: 0 },
  ],
};

export function StatsPageClient() {
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = getUserId();
    fetch(`/api/stats?userId=${encodeURIComponent(userId)}`)
      .then((res) => res.json())
      .then((data: Stats) => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-slate-900/40 px-6 py-16 text-center text-slate-400">
        Loading statistics…
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-slate-900/60 p-6">
          <p className="text-sm text-slate-400">Total articles read</p>
          <p className="mt-2 text-4xl font-bold text-white">{stats.totalRead}</p>
        </div>
        {CATEGORIES.map((cat) => (
          <div
            key={cat}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
          >
            <p className="text-sm text-slate-400">{cat}</p>
            <p
              className="mt-2 text-2xl font-bold"
              style={{ color: CATEGORY_COLORS[cat] }}
            >
              {stats.categoryBreakdown[cat]}
            </p>
            <p className="text-xs text-slate-500">last 7 days</p>
          </div>
        ))}
      </div>
      <StatsChart stats={stats} />
    </>
  );
}
