import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, HandHeart, LayoutGrid, Tv } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeCard } from "@/components/EpisodeCard";
import { QueueItem, WatchPlayer } from "@/components/WatchPlayer";
import {
  getEpisodeWithShow,
  getNextShowPick,
  getShowEpisodes,
  getUpNext,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = await getEpisodeWithShow(id).catch(() => null);
  if (!data) return { title: "Watch" };
  return { title: `${data.episode.title} — ${data.show.title}` };
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getEpisodeWithShow(id);
  if (!data) notFound();

  const { episode, show } = data;
  const [showEpisodes, upNextRaw, nextShowPick] = await Promise.all([
    getShowEpisodes(show.id),
    getUpNext(episode.id, show.id),
    getNextShowPick(show.id),
  ]);

  const items: QueueItem[] = showEpisodes.map((e) => ({
    id: e.id,
    youtubeId: e.youtubeId,
    title: e.title,
    showTitle: show.title,
    showSlug: show.slug,
    accent: show.accent,
    category: e.category,
  }));

  // After the finale, offer the first episode of another show so the fun never dead-ends.
  if (nextShowPick && !items.some((i) => i.id === nextShowPick.episode.id)) {
    items.push({
      id: nextShowPick.episode.id,
      youtubeId: nextShowPick.episode.youtubeId,
      title: nextShowPick.episode.title,
      showTitle: nextShowPick.show.title,
      showSlug: nextShowPick.show.slug,
      accent: nextShowPick.show.accent,
      category: nextShowPick.episode.category,
      isOtherShow: true,
    });
  }

  const initialIndex = Math.max(0, items.findIndex((i) => i.id === episode.id));
  // Keep discovery grid free of items already in the rail
  const upNext = upNextRaw.filter(({ episode: e }) => e.id !== episode.id).slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
      {/* Kid-sized navigation pills */}
      <nav className="mb-5 flex flex-wrap items-center gap-2.5">
        <Link
          href={`/shows/${show.slug}`}
          className="btn-slab inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-semibold text-white"
          style={{ backgroundColor: show.accent }}
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={3} />
          {show.title}
        </Link>
        <Link
          href="/shows"
          className="btn-slab inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 font-display text-sm font-semibold"
        >
          <LayoutGrid className="h-4 w-4 text-grape" strokeWidth={2.75} />
          All shows
        </Link>
      </nav>

      <WatchPlayer
        items={items}
        initialIndex={initialIndex}
        ageMin={show.ageMin}
        ageMax={show.ageMax}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="card-slab h-fit rounded-3xl bg-paper p-6">
          <h2 className="font-display text-lg font-semibold">About this show</h2>
          <p className="mt-2 text-sm font-bold leading-relaxed text-ink-soft">
            {show.description}
          </p>
          <p className="mt-3 text-xs font-bold leading-relaxed text-ink-soft">
            This episode was originally published on YouTube as &ldquo;{episode.originalTitle}
            &rdquo;. TOI Kids plays it through YouTube&apos;s official player — never re-uploaded,
            never clipped.
          </p>
        </div>

        <aside className="card-slab h-fit rounded-3xl bg-paper p-5">
          <div className="flex items-center gap-3">
            <span
              className="card-slab-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white"
              style={{ backgroundColor: show.accent }}
            >
              <Tv className="h-6 w-6" strokeWidth={2.5} />
            </span>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-ink-soft">
                Made with love by
              </p>
              <p className="font-display text-base font-semibold leading-tight">{show.creator}</p>
            </div>
          </div>
          <p className="mt-4 flex gap-2 rounded-2xl border-2 border-dashed border-ink/30 bg-cream p-3 text-xs font-bold leading-relaxed text-ink-soft">
            <HandHeart className="h-4 w-4 shrink-0 text-coral" />
            This plays the creator&apos;s original video through YouTube&apos;s official player.
            YouTube decides valid views, watch time, advertising and creator revenue.
          </p>
          <a
            href={show.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-slab mt-4 inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 font-display text-xs font-semibold text-white"
          >
            Visit their channel <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </aside>
      </div>

      {upNext.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            More from the <span className="text-teal">shelf</span>
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {upNext.map(({ episode: e, show: s }) => (
              <EpisodeCard key={e.id} episode={e} show={s} wide />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
