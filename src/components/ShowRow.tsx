"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { CATEGORY_META, CategoryKey } from "@/lib/catalog";
import type { Episode, Show } from "@/db/schema";
import { EpisodeCard } from "@/components/EpisodeCard";

export function ShowRow({
  category,
  items,
}: {
  category: CategoryKey;
  items: {
    show: Pick<Show, "title" | "slug" | "accent" | "ageMin" | "ageMax">;
    episode: Pick<Episode, "id" | "title" | "youtubeId" | "category">;
  }[];
}) {
  const meta = CATEGORY_META[category];
  const scroller = useRef<HTMLDivElement>(null);

  const nudge = (dir: 1 | -1) => {
    scroller.current?.scrollBy({ left: dir * 640, behavior: "smooth" });
  };

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <span
            className="card-slab-sm inline-flex -rotate-2 items-center gap-2 rounded-full px-4 py-1.5 font-display text-sm font-semibold text-white"
            style={{ backgroundColor: meta.color }}
          >
            <meta.icon className="h-4 w-4" strokeWidth={2.75} />
            {meta.label}
          </span>
          <p className="mt-2.5 pl-1 text-sm font-bold text-ink-soft">{meta.tagline}</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            onClick={() => nudge(-1)}
            aria-label="Scroll left"
            className="btn-slab grid h-10 w-10 place-items-center rounded-full bg-paper"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={3} />
          </button>
          <button
            onClick={() => nudge(1)}
            aria-label="Scroll right"
            className="btn-slab grid h-10 w-10 place-items-center rounded-full bg-paper"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>
      </div>
      <div
        ref={scroller}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-3 pt-1 sm:-mx-6 sm:px-6"
      >
        {items.map(({ show, episode }, i) => (
          <motion.div
            key={episode.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: Math.min(i * 0.05, 0.3), type: "spring", stiffness: 120, damping: 16 }}
            className="snap-start"
          >
            <EpisodeCard episode={episode} show={show} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
