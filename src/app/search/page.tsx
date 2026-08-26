import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { EpisodeCard } from "@/components/EpisodeCard";
import { SearchBar } from "@/components/SearchBar";
import { ShowCard } from "@/components/ShowCard";
import { searchCatalog, getShowsWithEpisodes } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const results = query ? await searchCatalog(query) : null;
  const allShows = query ? [] : await getShowsWithEpisodes();

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          What shall we <span className="text-sky">watch</span>?
        </h1>
        <p className="mt-3 text-sm font-bold text-ink-soft sm:text-base">
          Search everything on the shelf — shows, songs and episodes.
        </p>
        <div className="mt-7">
          <SearchBar initialQ={query} />
        </div>
      </div>

      {results !== null && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {results.length > 0 ? (
              <>
                {results.length} {results.length === 1 ? "treasure" : "treasures"} for{" "}
                <span className="text-coral">&ldquo;{query}&rdquo;</span>
              </>
            ) : (
              <>
                Hmm… nothing for <span className="text-coral">&ldquo;{query}&rdquo;</span> yet
              </>
            )}
          </h2>
          {results.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {results.map(({ episode, show }) => (
                <EpisodeCard key={episode.id} episode={episode} show={show} wide />
              ))}
            </div>
          ) : (
            <div className="card-slab mx-auto mt-8 max-w-md rounded-3xl bg-paper p-8 text-center">
              <SearchX className="mx-auto h-10 w-10 text-grape" />
              <p className="mt-3 font-display text-lg font-semibold">
                Try &ldquo;shark&rdquo;, &ldquo;dinosaur&rdquo; or &ldquo;counting&rdquo;
              </p>
              <p className="mt-1 text-sm font-bold text-ink-soft">
                Grown-ups can suggest new finds from the grown-ups&apos; corner.
              </p>
            </div>
          )}
        </section>
      )}

      {results === null && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            …or browse the <span className="text-tangerine">whole shelf</span>
          </h2>
          <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {allShows.map((show, i) => (
              <ShowCard
                key={show.slug}
                show={show}
                firstEpisode={show.episodes[0] ?? null}
                episodeCount={show.episodes.length}
                index={i}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
