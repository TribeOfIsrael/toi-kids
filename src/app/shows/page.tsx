import type { Metadata } from "next";
import { Tv } from "lucide-react";
import { ShowCard } from "@/components/ShowCard";
import { CATEGORY_ORDER, CATEGORY_META } from "@/lib/catalog";
import { getShowsWithEpisodes } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All shows",
  description: "Every channel on TOI Kids, hand-picked from YouTube's best kids' creators.",
};

export default async function ShowsPage() {
  const shows = await getShowsWithEpisodes();
  const episodeCount = shows.reduce((n, s) => n + s.episodes.length, 0);

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6">
      <div className="text-center">
        <span className="card-slab-sm inline-flex -rotate-2 items-center gap-2 rounded-full bg-sun px-4 py-1.5 font-display text-sm font-semibold">
          <Tv className="h-4 w-4" strokeWidth={2.75} />
          The whole shelf
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
          Pick a <span className="text-grape">favourite</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm font-bold text-ink-soft sm:text-base">
          {shows.length} channels and {episodeCount} episodes — every one of them
          streaming straight from the creators&apos; own YouTube.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {CATEGORY_ORDER.map((key) => {
            const meta = CATEGORY_META[key];
            return (
              <span
                key={key}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 text-xs font-extrabold text-white"
                style={{ backgroundColor: meta.color }}
              >
                <meta.icon className="h-3.5 w-3.5" />
                {meta.label}
              </span>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {shows.map((show, i) => (
          <ShowCard
            key={show.slug}
            show={show}
            firstEpisode={show.episodes[0] ?? null}
            episodeCount={show.episodes.length}
            index={i}
          />
        ))}
      </div>
    </main>
  );
}
