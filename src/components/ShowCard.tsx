import { Play, Users } from "lucide-react";
import Link from "next/link";
import type { Episode, Show } from "@/db/schema";
import { ageLabel, categoryMeta } from "@/lib/catalog";
import { thumbUrl } from "@/lib/youtube";

export function ShowCard({
  show,
  firstEpisode,
  episodeCount,
  index = 0,
}: {
  show: Show;
  firstEpisode: Episode | null;
  episodeCount: number;
  index?: number;
}) {
  const meta = categoryMeta(show.category);
  const tilt = index % 2 === 0 ? "-rotate-1" : "rotate-1";
  return (
    <Link
      href={`/shows/${show.slug}`}
      className={`group block ${tilt} transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5`}
    >
      <div className="card-slab overflow-hidden rounded-3xl bg-paper">
        <div className="relative bg-ink">
          {firstEpisode ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumbUrl(firstEpisode.youtubeId)}
              alt={show.title}
              loading="lazy"
              className="aspect-video w-full object-cover opacity-95 transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="aspect-video w-full" style={{ backgroundColor: show.accent }} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <span
            className="absolute bottom-3 left-3 rounded-full border-2 border-ink px-3 py-1 font-display text-xs font-semibold text-white"
            style={{ backgroundColor: show.accent }}
          >
            {show.title}
          </span>
          <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-sun transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-4 w-4 fill-ink" />
          </span>
        </div>
        <div className="p-4">
          <p className="line-clamp-2 text-sm font-bold leading-snug text-ink-soft">
            {show.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
            <span
              className="inline-flex items-center gap-1 rounded-full border-2 border-ink px-2 py-0.5 text-white"
              style={{ backgroundColor: meta.color }}
            >
              <meta.icon className="h-3 w-3" />
              {meta.label}
            </span>
            <span className="rounded-full border-2 border-ink bg-paper px-2 py-0.5">
              {ageLabel(show.ageMin, show.ageMax)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper px-2 py-0.5">
              <Users className="h-3 w-3" />
              {episodeCount} episodes
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
