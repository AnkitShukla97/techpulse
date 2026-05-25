import { BookmarksClient } from "@/components/BookmarksClient";

export const dynamic = "force-dynamic";

export default function BookmarksPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Your bookmarks
        </h1>
        <p className="mt-2 text-slate-400">
          Articles you saved appear here. Bookmarks are stored locally per
          browser profile.
        </p>
      </section>
      <BookmarksClient />
    </div>
  );
}
