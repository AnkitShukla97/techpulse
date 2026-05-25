import { format, formatDistanceToNow } from "date-fns";
import type { Category } from "@/types";

const CATEGORY_KEYWORDS: Record<Category, string[]> = {
  AI: [
    "ai",
    "artificial intelligence",
    "machine learning",
    "llm",
    "gpt",
    "neural",
    "openai",
    "deep learning",
  ],
  Web: [
    "web",
    "react",
    "next.js",
    "nextjs",
    "browser",
    "css",
    "html",
    "frontend",
    "javascript",
    "typescript",
  ],
  Mobile: ["mobile", "ios", "android", "iphone", "app store", "swift", "kotlin"],
  Hardware: [
    "chip",
    "gpu",
    "cpu",
    "hardware",
    "semiconductor",
    "nvidia",
    "apple silicon",
    "device",
  ],
  Software: [],
};

export function inferCategory(title: string, text = ""): Category {
  const haystack = `${title} ${text}`.toLowerCase();
  for (const category of ["AI", "Web", "Mobile", "Hardware"] as const) {
    if (CATEGORY_KEYWORDS[category].some((kw) => haystack.includes(kw))) {
      return category;
    }
  }
  return "Software";
}

export function formatPublishedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recently";
  return formatDistanceToNow(date, { addSuffix: true });
}

export function formatChartDay(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return format(date, "EEE");
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export const CATEGORY_COLORS: Record<Category, string> = {
  AI: "#8b5cf6",
  Web: "#3b82f6",
  Mobile: "#10b981",
  Hardware: "#f59e0b",
  Software: "#64748b",
};
