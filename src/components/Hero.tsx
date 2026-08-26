"use client";

import { motion } from "framer-motion";
import { PartyPopper, Play, ShieldCheck, Shuffle, Star, TrendingUp } from "lucide-react";
import Link from "next/link";

export function Hero({
  featuredTitle,
  featuredEpisode,
  featuredEpisodeId,
  accent,
  randomId,
  showCount,
  episodeCount,
}: {
  featuredTitle: string;
  featuredEpisode: string;
  featuredEpisodeId: string;
  accent: string;
  randomId: string;
  showCount: number;
  episodeCount: number;
}) {
  return (
    <div className="relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 16 }}
        >
          <span className="card-slab-sm inline-flex -rotate-2 items-center gap-2 rounded-full bg-paper px-4 py-1.5 font-display text-sm font-semibold">
            <PartyPopper className="h-4 w-4 text-coral" strokeWidth={2.75} />
            Hand-picked from YouTube, zero rabbit holes
          </span>
          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.02] sm:text-6xl lg:text-[4.3rem]">
            All their favourite shows.
            <br />
            <span className="relative inline-block text-coral">
              None of the weird stuff.
              <svg viewBox="0 0 320 14" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                <path d="M4 10 Q 42 2 80 8 T 158 8 T 238 8 T 316 8" fill="none" stroke="var(--color-sun)" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-bold leading-relaxed text-ink-soft sm:text-lg">
            TOI Kids curates personally verified kids&apos; channels into one happy, calm
            home. Kids press play on the creator&apos;s official YouTube upload — YouTube
            handles valid views, watch time, ads and creator revenue.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={`/watch/${featuredEpisodeId}`}
              className="btn-slab inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 font-display text-lg font-semibold text-white"
              style={{ backgroundColor: accent }}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white/80 bg-white/25">
                <Play className="ml-0.5 h-4 w-4 fill-white" />
              </span>
              Watch {featuredTitle}
            </Link>
            <Link
              href={`/watch/${randomId}`}
              className="btn-slab inline-flex items-center gap-2.5 rounded-2xl bg-paper px-6 py-3.5 font-display text-lg font-semibold"
            >
              <Shuffle className="h-5 w-5 text-grape" strokeWidth={2.75} />
              Surprise me
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 font-display text-sm font-semibold text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-leaf" strokeWidth={2.75} />
              {showCount} curated channels
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="h-5 w-5 text-sun" strokeWidth={2.75} />
              {episodeCount} cosy episodes
            </span>
            <span className="inline-flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-coral" strokeWidth={2.75} />
              100% of views go to creators
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.12 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div
            className="card-slab relative overflow-hidden rounded-[2.5rem] border-4"
            style={{ transform: "rotate(2deg)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/toi-mascot.png"
              alt="TOI, the friendly television mascot"
              className="block w-full"
            />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="card-slab-sm absolute -left-4 top-8 hidden rounded-2xl bg-paper px-4 py-2.5 sm:block"
          >
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-ink-soft">Now showing</p>
            <p className="font-display text-sm font-semibold">{featuredEpisode}</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 9, 0], rotate: [2, 4, 2] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="card-slab-sm absolute -right-3 bottom-10 rounded-2xl bg-sun px-4 py-2.5"
          >
            <p className="font-display text-sm font-semibold leading-tight">
              Plays on the official
              <br />
              YouTube upload
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
