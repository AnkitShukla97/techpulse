export type Category = "AI" | "Web" | "Mobile" | "Hardware" | "Software";

export interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  category: Category;
}

export interface Bookmark {
  id: string;
  articleId: string;
  userId: string;
  createdAt: Date;
  article?: Article;
}

export interface Stats {
  totalRead: number;
  categoryBreakdown: Record<Category, number>;
  weeklyActivity: { day: string; count: number }[];
}

export const CATEGORIES: Category[] = [
  "AI",
  "Web",
  "Mobile",
  "Hardware",
  "Software",
];
