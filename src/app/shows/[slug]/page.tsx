import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Play, Users } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeCard } from "@/components/EpisodeCard";
import { ageLabel, categoryMeta } from "@/lib/catalog";
import { getShowBySlug, getShowsWithEpisodes } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const show = await getShowBySlug(slug).catch(() => null);
  if (!show) return { title: "Show not found" };
  return { title: show.title, description: show.description };
}

export default async function ShowPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const show = await getShowBySlug(slug);
  if (!show) notFound();

  const others = (await getShowsWithEpisodes()).filter((s) => s.slug !== slug).slice(0, 4);
  const meta = categoryMeta(show.category);
  const first = show.episodes[0];

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <Link
        href="/shows"
        className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink-soft hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={3} /> All shows
      </Link>

      {/* Show banner */}
      <header
        className="card-slab mt-5 overflow-hidden rounded-[2.5rem] border-4 text-white"
        style={{ backgroundColor: show.accent }}
      >
        <div className="dot-grid grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink/85 px-3 py-1 text-xs font-extrabold">
                <meta.icon className="h-3.5 w-3.5" />
                {meta.label}
              </span>
              <span className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-extrabold text-ink">
                {ageLabel(show.ageMin, show.ageMax)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-extrabold text-ink">
                <Users className="h-3 w-3" />
                {show.episodes.length} episodes
              </span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold leading-none drop-shadow-[2px_2px_0_rgba(47,42,60,0.55)] sm:text-6xl">
              {show.title}
            </h1>
            <p className="mt-4 max-w-xl font-display text-sm font-medium leading-relaxed text-white/95 sm:text-base">
              {show.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {first && (
                <Link
                  href={`/watch/${first.id}`}
                  className="btn-slab inline-flex items-center gap-2 rounded-2xl bg-paper px-5 py-3 font-display text-base font-semibold text-ink"
                >
                  <Play className="h-5 w-5 fill-coral text-coral" />
                  Start watching
                </Link>
              )}
              <a
                href={show.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-slab inline-flex items-center gap-2 rounded-2xl bg-ink/85 px-5 py-3 font-display text-base font-semibold text-white"
              >
                {show.creator} on YouTube <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
          {first && (
            <Link href={`/watch/${first.id}`} className="group hidden lg:block">
              <div className="card-slab rotate-2 overflow-hidden rounded-3xl border-4 bg-ink transition-transform duration-300 group-hover:rotate-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${first.youtubeId}/hqdefault.jpg`}
                  alt={first.title}
                  className="aspect-video w-full object-cover"
                />
              </div>
            </Link>
          )}
        </div>
      </header>

      {/* Episodes in order */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Watch in <span style={{ color: show.accent }}>order</span>
            </h2>
            <p className="mt-1.5 text-sm font-bold text-ink-soft">
              Start at number 1 — when each episode ends, a giant Next button keeps the fun going.
            </p>
          </div>
          {first && (
            <Link
              href={`/watch/${first.id}`}
              className="btn-slab inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 font-display text-sm font-semibold"
            >
              <Play className="h-4 w-4 fill-ink" />
              Play from episode 1
            </Link>
          )}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {show.episodes.map((episode, i) => (
            <EpisodeCard key={episode.id} episode={episode} show={show} wide index={i + 1} />
          ))}
        </div>
      </section>

      {/* Other crews */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold">More crews to meet</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {others.map((s, i) => (
            <Link
              key={s.slug}
              href={`/shows/${s.slug}`}
              className={`btn-slab inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 font-display text-sm font-semibold ${
                i % 2 ? "rotate-1" : "-rotate-1"
              } hover:rotate-0`}
            >
              <span className="h-3 w-3 rounded-full border-2 border-ink" style={{ backgroundColor: s.accent }} />
              {s.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
