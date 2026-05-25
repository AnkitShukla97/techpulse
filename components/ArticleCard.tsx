import Link from "next/link";
import type { Article } from "@/types";
import { formatPublishedAt, CATEGORY_COLORS, cn } from "@/lib/utils";
import { BookmarkButton } from "@/components/BookmarkButton";

interface ArticleCardProps {
  article: Article;
  bookmarked?: boolean;
}

export function ArticleCard({ article, bookmarked = false }: ArticleCardProps) {
  const accent = CATEGORY_COLORS[article.category];

  return (
    <article className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl shadow-black/20 transition hover:border-white/20 hover:bg-slate-900/80">
      <div className="mb-3 flex items-start justify-between gap-3">
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
          )}
          style={{
            backgroundColor: `${accent}22`,
            color: accent,
            border: `1px solid ${accent}44`,
          }}
        >
          {article.category}
        </span>
        <BookmarkButton article={article} initialBookmarked={bookmarked} />
      </div>
      <Link href={`/article/${article.id}`} className="flex flex-1 flex-col">
        <h2 className="mb-2 text-lg font-semibold leading-snug text-white group-hover:text-violet-200">
          {article.title}
        </h2>
        <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
          {article.description}
        </p>
        <div className="mt-auto flex items-center justify-between text-xs text-slate-500">
          <span className="font-medium text-slate-400">{article.source}</span>
          <time dateTime={article.publishedAt}>
            {formatPublishedAt(article.publishedAt)}
          </time>
        </div>
      </Link>
    </article>
  );
}
