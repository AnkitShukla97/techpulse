import type { Article, Category } from "@/types";
import { inferCategory } from "@/lib/utils";

const HN_BASE = "https://hacker-news.firebaseio.com/v0";
const REVALIDATE_SECONDS = 3600;

type HNItem = {
  id: number;
  title?: string;
  url?: string;
  text?: string;
  by?: string;
  time?: number;
  score?: number;
  descendants?: number;
  type?: string;
};

type NewsApiArticle = {
  source?: { name?: string };
  title?: string;
  description?: string;
  url?: string;
  publishedAt?: string;
};

async function fetchHNItem(id: number): Promise<HNItem | null> {
  const res = await fetch(`${HN_BASE}/item/${id}.json`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return null;
  return res.json();
}

function hnItemToArticle(item: HNItem): Article | null {
  if (!item.title || item.type === "job") return null;
  const url =
    item.url ?? `https://news.ycombinator.com/item?id=${item.id}`;
  const publishedAt = item.time
    ? new Date(item.time * 1000).toISOString()
    : new Date().toISOString();
  const description =
    item.text?.replace(/<[^>]+>/g, " ").slice(0, 280) ||
    `${item.score ?? 0} points · ${item.descendants ?? 0} comments`;

  return {
    id: String(item.id),
    title: item.title,
    description,
    url,
    source: "Hacker News",
    publishedAt,
    category: inferCategory(item.title, description),
  };
}

async function fetchFromHackerNews(limit = 30): Promise<Article[]> {
  const res = await fetch(`${HN_BASE}/topstories.json`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error("Failed to fetch Hacker News stories");
  const ids: number[] = await res.json();
  const slice = ids.slice(0, limit);
  const items = await Promise.all(slice.map(fetchHNItem));
  return items
    .filter((item): item is HNItem => item !== null)
    .map(hnItemToArticle)
    .filter((a): a is Article => a !== null);
}

async function fetchFromNewsAPI(
  category?: Category,
  limit = 30,
): Promise<Article[]> {
  const key = process.env.NEWS_API_KEY;
  if (!key) return [];

  const query =
    category === "AI"
      ? "artificial intelligence OR machine learning"
      : category === "Mobile"
        ? "mobile OR iOS OR Android"
        : category === "Hardware"
          ? "hardware OR chip OR GPU"
          : "technology OR software OR programming";

  const url = new URL("https://newsapi.org/v2/everything");
  url.searchParams.set("q", query);
  url.searchParams.set("language", "en");
  url.searchParams.set("sortBy", "publishedAt");
  url.searchParams.set("pageSize", String(limit));
  url.searchParams.set("apiKey", key);

  const res = await fetch(url.toString(), {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return [];

  const data = (await res.json()) as { articles?: NewsApiArticle[] };
  return (data.articles ?? [])
    .filter((a) => a.title && a.url)
    .map((a, index) => {
      const title = a.title!;
      const description = a.description ?? "";
      return {
        id: `newsapi-${index}-${Buffer.from(a.url!).toString("base64url").slice(0, 12)}`,
        title,
        description: description || "No description available.",
        url: a.url!,
        source: a.source?.name ?? "NewsAPI",
        publishedAt: a.publishedAt ?? new Date().toISOString(),
        category: inferCategory(title, description),
      } satisfies Article;
    });
}

export async function getNews(category?: Category): Promise<Article[]> {
  const preferNewsApi = Boolean(process.env.NEWS_API_KEY);
  let articles: Article[];

  if (preferNewsApi) {
    articles = await fetchFromNewsAPI(category, 40);
    if (articles.length === 0) {
      articles = await fetchFromHackerNews(40);
    }
  } else {
    articles = await fetchFromHackerNews(40);
  }

  if (category) {
    articles = articles.filter((a) => a.category === category);
  }

  return articles.slice(0, 30);
}

export async function getArticleById(id: string): Promise<Article | null> {
  if (id.startsWith("newsapi-")) {
    const articles = await getNews();
    return articles.find((a) => a.id === id) ?? null;
  }

  const numericId = Number(id);
  if (Number.isNaN(numericId)) return null;

  const item = await fetchHNItem(numericId);
  if (!item) return null;
  return hnItemToArticle(item);
}
