"use client";

import { motion } from "framer-motion";
import {
  Check,
  CirclePlay,
  ExternalLink,
  PartyPopper,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Star,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import YouTube from "react-youtube";
import { ageLabel, categoryMeta } from "@/lib/catalog";
import { thumbUrl, watchOnYoutubeUrl } from "@/lib/youtube";

export type QueueItem = {
  id: string;
  youtubeId: string;
  title: string;
  showTitle: string;
  showSlug: string;
  accent: string;
  category: string;
  isOtherShow?: boolean;
};

export function WatchPlayer({
  items,
  initialIndex,
  ageMin,
  ageMax,
}: {
  items: QueueItem[];
  initialIndex: number;
  ageMin: number;
  ageMax: number;
}) {
  const [idx, setIdx] = useState(Math.max(0, initialIndex));
  const [phase, setPhase] = useState<"poster" | "play" | "end">("poster");
  const [replayKey, setReplayKey] = useState(0);
  const logged = useRef<Set<string>>(new Set());

  const current = items[idx];
  const nextTarget = items[idx + 1] ?? null;
  const sameShowItems = useMemo(() => items.filter((i) => !i.isOtherShow), [items]);
  const meta = categoryMeta(current.category);
  const numberInShow = sameShowItems.findIndex((i) => i.id === current.id) + 1;

  const logPlay = (episodeId: string) => {
    if (logged.current.has(episodeId)) return;
    logged.current.add(episodeId);
    fetch("/api/plays", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ episodeId }),
    }).catch(() => {});
  };

  const play = (index: number) => {
    setIdx(index);
    setReplayKey((k) => k + 1);
    setPhase("play");
  };

  const replay = () => {
    setReplayKey((k) => k + 1);
    setPhase("play");
  };

  return (
    <div>
      {/* Video stage */}
      <div className="card-slab relative overflow-hidden rounded-[2rem] border-4 bg-ink">
        <div className="relative aspect-video w-full">
          {phase === "play" ? (
            <YouTube
              key={`${current.id}-${replayKey}`}
              videoId={current.youtubeId}
              className="absolute inset-0 h-full w-full"
              iframeClassName="h-full w-full"
              opts={{
                width: "100%",
                height: "100%",
                playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 },
              }}
              onPlay={() => logPlay(current.id)}
              onEnd={() => setPhase("end")}
              onError={() => setPhase("end")}
            />
          ) : phase === "end" ? (
            /* ------- Intermission: one big friendly tap to keep watching ------- */
            <div className="absolute inset-0 grid place-items-center overflow-hidden bg-grape p-4 sm:p-8">
              <div className="dot-grid absolute inset-0 opacity-40" />
              {[0, 1, 2, 3, 4, 5].map((s) => (
                <motion.span
                  key={s}
                  initial={{ scale: 0, rotate: 0 }}
                  animate={{ scale: 1, rotate: s * 40 }}
                  transition={{ delay: 0.08 * s, type: "spring", stiffness: 200, damping: 12 }}
                  className="absolute"
                  style={{
                    left: `${12 + s * 14}%`,
                    top: `${s % 2 === 0 ? 12 : 74}%`,
                  }}
                >
                  <Star
                    className={s % 3 === 0 ? "h-6 w-6 fill-sun text-sun" : "h-4 w-4 fill-berry text-berry"}
                  />
                </motion.span>
              ))}
              <div className="relative max-w-xl text-center">
                <motion.p
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="font-display text-2xl font-bold text-white drop-shadow-[2px_2px_0_rgba(47,42,60,0.6)] sm:text-4xl"
                >
                  {nextTarget ? (
                    <>
                      <PartyPopper className="mr-2 inline h-7 w-7 text-sun" />
                      That was great — ready for more?
                    </>
                  ) : (
                    <>You finished the whole shelf, superstar!</>
                  )}
                </motion.p>

                {nextTarget ? (
                  <motion.div
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="mt-5 flex flex-col items-center gap-5 sm:flex-row"
                  >
                    <button
                      onClick={() => play(idx + 1)}
                      className="group flex items-center gap-4 text-left"
                      aria-label={`Play next: ${nextTarget.title}`}
                    >
                      <span className="relative block shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbUrl(nextTarget.youtubeId)}
                          alt={nextTarget.title}
                          className="w-36 -rotate-2 rounded-2xl border-[3px] border-ink object-cover shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-300 group-hover:rotate-0 sm:w-44"
                        />
                      </span>
                      <span>
                        <span className="rounded-full border-2 border-ink bg-sun px-3 py-0.5 text-[11px] font-extrabold text-ink">
                          UP NEXT{nextTarget.isOtherShow ? ` · ${nextTarget.showTitle}` : ""}
                        </span>
                        <span className="mt-1.5 block font-display text-lg font-semibold leading-tight text-white sm:text-xl">
                          {nextTarget.title}
                        </span>
                        <span className="btn-slab mt-2.5 inline-flex items-center gap-2 rounded-2xl bg-coral px-6 py-3 font-display text-xl font-semibold text-white transition-transform group-hover:scale-[1.04]">
                          <Play className="h-6 w-6 fill-white" />
                          Next episode
                        </span>
                      </span>
                    </button>
                  </motion.div>
                ) : (
                  <Link
                    href={`/shows/${current.showSlug}`}
                    className="btn-slab mt-6 inline-flex items-center gap-2 rounded-2xl bg-sun px-6 py-3.5 font-display text-lg font-semibold"
                  >
                    <Sparkles className="h-5 w-5" />
                    Pick another adventure
                  </Link>
                )}

                <button
                  onClick={replay}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full border-2 border-white/70 px-4 py-1.5 font-display text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <RotateCcw className="h-4 w-4" />
                  Watch that one again
                </button>
              </div>
            </div>
          ) : (
            /* ------- Poster facade: first tap starts the show (and the counted view) ------- */
            <button
              onClick={() => play(idx)}
              className="group relative block h-full w-full"
              aria-label={`Play ${current.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumbUrl(current.youtubeId, "maxres")}
                onError={(e) => {
                  const el = e.currentTarget;
                  if (!el.src.includes("hqdefault")) el.src = thumbUrl(current.youtubeId, "hq");
                }}
                alt={current.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <motion.span
                whileHover={{ scale: 1.08, rotate: -3 }}
                whileTap={{ scale: 0.94 }}
                className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-ink bg-coral shadow-[6px_6px_0_0_var(--color-ink)] sm:h-24 sm:w-24"
              >
                <Play className="ml-1.5 h-9 w-9 fill-white text-white sm:h-11 sm:w-11" />
              </motion.span>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-paper px-4 py-1.5 font-display text-xs font-semibold sm:text-sm">
                Tap to play the official YouTube video
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Now-playing label */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
          {current.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          {!current.isOtherShow && numberInShow > 0 && (
            <span className="rounded-full border-2 border-ink bg-ink px-3 py-1 text-xs font-extrabold text-cream">
              Episode {numberInShow} of {sameShowItems.length}
            </span>
          )}
          <span
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 text-xs font-extrabold text-white"
            style={{ backgroundColor: meta.color }}
          >
            <meta.icon className="h-3.5 w-3.5" />
            {meta.label}
          </span>
          <span className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-extrabold">
            {ageLabel(ageMin, ageMax)}
          </span>
          <span
            className="rounded-full border-2 border-ink px-3 py-1 text-xs font-extrabold text-white"
            style={{ backgroundColor: current.accent }}
          >
            {current.showTitle}
          </span>
          <a
            href={watchOnYoutubeUrl(current.youtubeId)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-extrabold hover:bg-sun"
          >
            <CirclePlay className="h-3.5 w-3.5 text-coral" />
            Open on YouTube <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Watch-in-order rail */}
      <div className="mt-8">
        <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold sm:text-2xl">
          <Sparkles className="h-5 w-5 text-tangerine" />
          Watch in order
        </h2>
        <p className="mt-1 text-xs font-bold text-ink-soft sm:text-sm">
          Tap any picture to jump to that episode — when one ends, the giant Next button is waiting.
        </p>
        <div className="no-scrollbar -mx-4 mt-4 flex gap-4 overflow-x-auto px-4 pb-3 pt-1 sm:-mx-6 sm:px-6">
          {items.map((item, i) => {
            const isNow = i === idx;
            const isDone = i < idx && !item.isOtherShow;
            return (
              <button
                key={item.id}
                onClick={() => play(i)}
                className={`group w-36 shrink-0 text-left transition-transform hover:-translate-y-1 sm:w-44 ${
                  isNow ? "-translate-y-1" : ""
                }`}
                aria-label={`Play ${item.title}`}
              >
                <span
                  className={`relative block overflow-hidden rounded-2xl border-[3px] bg-ink ${
                    isNow
                      ? "border-ink shadow-[4px_4px_0_0_var(--color-ink)]"
                      : "border-ink/70"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbUrl(item.youtubeId, "mq")}
                    alt=""
                    loading="lazy"
                    className={`aspect-video w-full object-cover ${isDone ? "opacity-60" : ""}`}
                  />
                  <span
                    className={`absolute left-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ink font-display text-[11px] font-bold ${
                      isNow ? "bg-coral text-white" : "bg-paper"
                    }`}
                  >
                    {isNow ? <Play className="h-3 w-3 fill-white" /> : item.isOtherShow ? "?" : sameShowItems.findIndex((s) => s.id === item.id) + 1}
                  </span>
                  {isDone && (
                    <span className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-leaf">
                      <Check className="h-3.5 w-3.5 text-white" strokeWidth={3.5} />
                    </span>
                  )}
                  {isNow && (
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-sun px-2 py-0 text-[10px] font-extrabold">
                      NOW PLAYING
                    </span>
                  )}
                </span>
                <span className="mt-1.5 line-clamp-2 block px-0.5 text-xs font-extrabold leading-tight">
                  {item.title}
                </span>
                {item.isOtherShow && (
                  <span className="mt-0.5 inline-flex items-center gap-1 px-0.5 text-[10px] font-extrabold uppercase tracking-wide" style={{ color: item.accent }}>
                    <SkipForward className="h-3 w-3" /> then {item.showTitle}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
