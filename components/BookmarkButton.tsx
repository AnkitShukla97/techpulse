"use client";

import { useCallback, useEffect, useState } from "react";
import type { Article } from "@/types";
import { getUserId } from "@/lib/user-id";

interface BookmarkButtonProps {
  article: Article;
  initialBookmarked?: boolean;
}

export function BookmarkButton({
  article,
  initialBookmarked = false,
}: BookmarkButtonProps) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setBookmarked(initialBookmarked);
  }, [initialBookmarked]);

  const toggle = useCallback(async () => {
    setLoading(true);
    const userId = getUserId();
    try {
      if (bookmarked) {
        const res = await fetch(
          `/api/bookmarks?articleId=${encodeURIComponent(article.id)}`,
          {
            method: "DELETE",
            headers: { "x-user-id": userId },
          },
        );
        if (res.ok) setBookmarked(false);
      } else {
        const res = await fetch("/api/bookmarks", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-user-id": userId,
          },
          body: JSON.stringify({ article }),
        });
        if (res.ok) setBookmarked(true);
      }
    } finally {
      setLoading(false);
    }
  }, [article, bookmarked]);

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      aria-pressed={bookmarked}
      aria-label={bookmarked ? "Remove bookmark" : "Save article"}
      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white disabled:opacity-50"
    >
      <span className={bookmarked ? "text-amber-400" : "text-slate-400"}>
        {bookmarked ? "★" : "☆"}
      </span>
      {bookmarked ? "Saved" : "Save"}
    </button>
  );
}
