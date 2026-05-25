import { getNews } from "@/lib/api";
import { NewsGrid } from "@/components/NewsGrid";
import { CategoryFilter } from "@/components/CategoryFilter";
import type { Category } from "@/types";
import { CATEGORIES } from "@/types";

export const revalidate = 3600;

interface HomeProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const raw = params.category;
  const category =
    raw && CATEGORIES.includes(raw as Category) ? (raw as Category) : undefined;

  const articles = await getNews(category);
  const source = process.env.NEWS_API_KEY ? "NewsAPI" : "Hacker News";

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Today in tech
          </h1>
          <p className="mt-2 max-w-2xl text-slate-400">
            Server-rendered feed from {source}, refreshed hourly. Save articles
            and track your reading habits on the stats page.
          </p>
        </div>
        <CategoryFilter active={category} />
      </section>

      <NewsGrid articles={articles} />
    </div>
  );
}
