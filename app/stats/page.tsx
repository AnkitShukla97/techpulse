import { StatsPageClient } from "@/components/StatsPageClient";

export default function StatsPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Reading stats
        </h1>
        <p className="mt-2 text-slate-400">
          Analytics from articles you open in this browser. Data updates when
          you view an article detail page.
        </p>
      </section>
      <StatsPageClient />
    </div>
  );
}
