"use client";

import { useEffect, useState } from "react";
import type { Article } from "@/types";
import { NewsGrid } from "@/components/NewsGrid";
import { getUserId } from "@/lib/user-id";

export function BookmarksClient() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = getUserId();
    fetch("/api/bookmarks", { headers: { "x-user-id": userId } })
      .then((res) => res.json())
      .then((data: { articles?: Article[] }) => {
        setArticles(data.articles ?? []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-slate-900/40 px-6 py-16 text-center text-slate-400">
        Loading bookmarks…
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-16 text-center">
        <p className="text-slate-400">No bookmarks yet.</p>
        <p className="mt-2 text-sm text-slate-500">
          Tap Save on any article in the feed to add it here.
        </p>
      </div>
    );
  }

  const ids = new Set(articles.map((a) => a.id));
  return <NewsGrid articles={articles} bookmarkedIds={ids} />;
}
