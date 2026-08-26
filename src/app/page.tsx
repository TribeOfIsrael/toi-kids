import { ArrowRight, HandHeart, MoonStar, ShieldCheck, Sparkles, Star } from "lucide-react";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Decor";
import { ShowRow } from "@/components/ShowRow";
import { ShowCard } from "@/components/ShowCard";
import { getFeaturedShow, getRowsByCategory, getShowsWithEpisodes } from "@/lib/data";

export const dynamic = "force-dynamic";

const WHY = [
  {
    icon: ShieldCheck,
    color: "#6FBF44",
    title: "No rabbit holes",
    body: "No algorithm, no autoplay roulette, no weird corners of the internet. Just a shelf of shows we chose ourselves.",
  },
  {
    icon: HandHeart,
    color: "#FF6B6B",
    title: "Creators keep the playback",
    body: "Kids watch the creator's original upload in YouTube's official player. YouTube decides valid views, watch time, ads and revenue.",
  },
  {
    icon: MoonStar,
    color: "#5B5F97",
    title: "Built-in wind-down",
    body: "A dedicated shelf of slow, gentle picks for that last show before bed. Softer songs, calmer voices, sleepier kids.",
  },
];

export default async function HomePage() {
  const [rows, featured, showsWithEps] = await Promise.all([
    getRowsByCategory(),
    getFeaturedShow(),
    getShowsWithEpisodes(),
  ]);

  const allEpisodes = showsWithEps.flatMap((s) => s.episodes);
  const randomEpisode = allEpisodes[Math.floor(Math.random() * allEpisodes.length)];
  const featuredEpisode = featured?.episodes[0] ?? randomEpisode;

  return (
    <main>
      <Hero
        featuredTitle={featured?.title ?? "the shows"}
        featuredEpisode={featuredEpisode?.title ?? "a surprise"}
        featuredEpisodeId={featuredEpisode?.id ?? ""}
        accent={featured?.accent ?? "#FF6B6B"}
        randomId={randomEpisode?.id ?? ""}
        showCount={showsWithEps.length}
        episodeCount={allEpisodes.length}
      />

      {/* Ticker of channels — repeated so even a tiny verified shelf flows edge-to-edge */}
      <div className="border-y-[3px] border-ink bg-ink py-3.5">
        <Marquee>
          {Array.from({ length: 5 })
            .flatMap(() => showsWithEps)
            .map((s, i) => (
              <span
                key={`m-${s.slug}-${i}`}
                className="inline-flex items-center gap-3 font-display text-lg font-semibold text-cream"
              >
                <Star className="h-4 w-4 fill-sun text-sun" />
                {s.title}
              </span>
            ))}
        </Marquee>
      </div>

      {/* Category shelves */}
      <div className="pt-8">
        {rows.map((row) => (
          <ShowRow key={row.key} category={row.key} items={row.items} />
        ))}
      </div>

      {/* Why parents breathe easy */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8 text-center">
          <span className="card-slab-sm inline-block -rotate-1 rounded-full bg-grape px-4 py-1.5 font-display text-sm font-semibold text-white">
            <Sparkles className="mr-1.5 inline h-4 w-4" />
            Why grown-ups breathe easy here
          </span>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {WHY.map((w, i) => (
            <div
              key={w.title}
              className={`card-slab rounded-3xl bg-paper p-6 ${i === 1 ? "md:-rotate-1" : i === 0 ? "md:rotate-1" : ""} transition-transform duration-300 hover:rotate-0`}
            >
              <span
                className="card-slab-sm grid h-12 w-12 place-items-center rounded-2xl text-white"
                style={{ backgroundColor: w.color }}
              >
                <w.icon className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm font-bold leading-relaxed text-ink-soft">{w.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/parents"
            className="btn-slab inline-flex items-center gap-2 rounded-2xl bg-sky px-6 py-3 font-display text-base font-semibold text-white"
          >
            The grown-ups&apos; corner
            <ArrowRight className="h-5 w-5" strokeWidth={2.75} />
          </Link>
        </div>
      </section>

      {/* The whole gang */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Meet the <span className="text-coral">whole gang</span>
            </h2>
            <p className="mt-2 text-sm font-bold text-ink-soft">
              Every channel, lovingly lifted straight from YouTube.
            </p>
          </div>
          <Link
            href="/shows"
            className="btn-slab inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 font-display text-sm font-semibold"
          >
            Browse all shows <ArrowRight className="h-4 w-4" strokeWidth={3} />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showsWithEps.slice(0, 6).map((show, i) => (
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
    </main>
  );
}
