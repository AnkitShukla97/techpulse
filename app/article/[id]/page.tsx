import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleById } from "@/lib/api";
import { BookmarkButton } from "@/components/BookmarkButton";
import { RecordRead } from "@/components/RecordRead";
import { formatPublishedAt, CATEGORY_COLORS } from "@/lib/utils";

export const revalidate = 3600;

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = await getArticleById(id);

  if (!article) notFound();

  const accent = CATEGORY_COLORS[article.category];

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <RecordRead articleId={article.id} category={article.category} />
      <Link
        href="/"
        className="inline-flex text-sm text-violet-400 hover:text-violet-300"
      >
        ← Back to feed
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <span
          className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
          style={{
            backgroundColor: `${accent}22`,
            color: accent,
            border: `1px solid ${accent}44`,
          }}
        >
          {article.category}
        </span>
        <BookmarkButton article={article} />
      </div>
      <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
        {article.title}
      </h1>
      <div className="flex items-center gap-4 text-sm text-slate-400">
        <span>{article.source}</span>
        <time dateTime={article.publishedAt}>
          {formatPublishedAt(article.publishedAt)}
        </time>
      </div>
      <p className="text-lg leading-relaxed text-slate-300">
        {article.description}
      </p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex rounded-xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:bg-violet-400"
      >
        Read full article →
      </a>
    </article>
  );
}
