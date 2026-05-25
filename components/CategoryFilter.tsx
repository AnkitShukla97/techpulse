import Link from "next/link";
import type { Category } from "@/types";
import { CATEGORIES } from "@/types";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  active?: Category;
}

export function CategoryFilter({ active }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/"
        className={cn(
          "rounded-full px-4 py-1.5 text-sm font-medium transition",
          !active
            ? "bg-violet-500 text-white shadow-lg shadow-violet-500/30"
            : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white",
        )}
      >
        All
      </Link>
      {CATEGORIES.map((cat) => (
        <Link
          key={cat}
          href={`/?category=${cat}`}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition",
            active === cat
              ? "bg-violet-500 text-white shadow-lg shadow-violet-500/30"
              : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white",
          )}
        >
          {cat}
        </Link>
      ))}
    </div>
  );
}
