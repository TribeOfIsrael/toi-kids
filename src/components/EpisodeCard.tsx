"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Link from "next/link";
import { thumbUrl } from "@/lib/youtube";
import { ageLabel, categoryMeta } from "@/lib/catalog";
import type { Episode, Show } from "@/db/schema";

export function EpisodeCard({
  episode,
  show,
  wide = false,
  index,
}: {
  episode: Pick<Episode, "id" | "title" | "youtubeId" | "category">;
  show: Pick<Show, "title" | "slug" | "accent" | "ageMin" | "ageMax">;
  wide?: boolean;
  index?: number;
}) {
  const meta = categoryMeta(episode.category);
  return (
    <motion.div
      whileHover={{ y: -6, rotate: -0.7 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      className={wide ? "w-full" : "w-[270px] shrink-0 sm:w-[310px]"}
    >
      <Link href={`/watch/${episode.id}`} className="group block" aria-label={`Watch ${episode.title}`}>
        <div className="card-slab relative overflow-hidden rounded-3xl bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumbUrl(episode.youtubeId)}
            alt={episode.title}
            loading="lazy"
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 scale-90 place-items-center rounded-full border-[3px] border-ink bg-sun opacity-0 shadow-[3px_3px_0_0_var(--color-ink)] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              <Play className="ml-0.5 h-6 w-6 fill-ink text-ink" />
            </span>
          </div>
          <span
            className="absolute left-3 top-3 rounded-full border-2 border-ink px-2.5 py-0.5 text-[11px] font-extrabold text-white"
            style={{ backgroundColor: meta.color }}
          >
            {meta.label}
          </span>
          <span className="absolute right-3 top-3 rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 text-[11px] font-extrabold">
            {ageLabel(show.ageMin, show.ageMax)}
          </span>
          {index !== undefined && (
            <span className="absolute bottom-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-sun font-display text-sm font-bold shadow-[2px_2px_0_0_var(--color-ink)]">
              {index}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-start justify-between gap-2 px-0.5">
          <div>
            <h3 className="font-display text-base font-semibold leading-tight sm:text-lg">
              {episode.title}
            </h3>
            <p
              className="mt-0.5 inline-block rounded-full border-2 border-ink px-2 py-0 text-xs font-extrabold text-white"
              style={{ backgroundColor: show.accent }}
            >
              {show.title}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
