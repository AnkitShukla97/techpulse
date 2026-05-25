import type { Article } from "@/types";
import { ArticleCard } from "@/components/ArticleCard";

interface NewsGridProps {
  articles: Article[];
  bookmarkedIds?: Set<string>;
}

export function NewsGrid({ articles, bookmarkedIds }: NewsGridProps) {
  if (articles.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-16 text-center">
        <p className="text-slate-400">No articles found for this filter.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          bookmarked={bookmarkedIds?.has(article.id)}
        />
      ))}
    </div>
  );
}
