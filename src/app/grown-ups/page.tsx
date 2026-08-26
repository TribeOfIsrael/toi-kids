import type { Metadata } from "next";
import {
  Activity,
  ArrowDownToDot,
  CheckCheck,
  Clapperboard,
  Coins,
  Eye,
  HandHeart,
  History,
  Hourglass,
  ListChecks,
  LogOut,
  MousePointerClick,
  Rabbit,
  ShieldCheck,
  Timer,
  Trash2,
} from "lucide-react";
import { AddChannelForm } from "@/components/AddChannelForm";
import { AddVideoForm } from "@/components/AddVideoForm";
import { getShowsWithEpisodes, getStats } from "@/lib/data";
import { removeShowAction, setShowLiveAction } from "@/app/grown-ups/actions";
import { logoutAdminAction } from "@/app/grown-ups/auth-actions";
import { requireAdmin } from "@/lib/admin-auth";
import { thumbUrl } from "@/lib/youtube";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Control room",
  description: "Private TOI Kids catalog controls and anonymous playback statistics.",
  robots: { index: false, follow: false },
};

const HOW_IT_WORKS = [
  {
    icon: MousePointerClick,
    color: "#FF6B6B",
    title: "1. A kid presses play",
    body: "Every player on TOI Kids is YouTube's official embedded player, connected to the creator's original upload.",
  },
  {
    icon: ArrowDownToDot,
    color: "#8467E8",
    title: "2. YouTube handles playback",
    body: "Playback is user-initiated rather than silent autoplay. YouTube applies its own systems to validate views and watch time.",
  },
  {
    icon: Coins,
    color: "#6FBF44",
    title: "3. The original upload benefits",
    body: "TOI Kids never re-uploads the video. Any qualifying view, watch time, advertising or revenue remains associated with the creator's upload under YouTube's policies.",
  },
];

const RULES = [
  "Every show is hand-picked by a human — no algorithm fills these shelves.",
  "Videos stream from the creator's official YouTube upload. Nothing is re-uploaded or clipped.",
  "No comments, no suggested-video maze, no outbound links inside the player area.",
  "No ads from TOI Kids, ever. Any ads come from YouTube itself and pay the creator.",
  "A dedicated Wind-Down shelf keeps the last show of the day slow and sleepy.",
];

export default async function GrownUpsPage() {
  await requireAdmin();
  const [stats, shelf] = await Promise.all([getStats(), getShowsWithEpisodes(true)]);
  const showOptions = shelf.map((s) => ({
    id: s.id,
    title: s.status === "pending" ? `${s.title} (review)` : s.title,
    accent: s.accent,
  }));
  const pendingShows = shelf.filter((s) => s.status === "pending");
  const maxTop = Math.max(1, ...stats.top.map((t) => t.plays));

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6">
      {/* Hero */}
      <header className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="card-slab-sm inline-flex -rotate-2 items-center gap-2 rounded-full bg-sky px-4 py-1.5 font-display text-sm font-semibold text-white">
            <ShieldCheck className="h-4 w-4" strokeWidth={2.75} />
            The grown-ups&apos; corner
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
            YouTube has everything.
            <br />
            <span className="text-grape">That was the problem.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm font-bold leading-relaxed text-ink-soft sm:text-base">
            TOI Kids keeps the magic of the YouTube kids&apos; creators you personally
            verify — right now that&apos;s The Professor Paw and Twinklelight Tales — and
            removes the feed, comments and algorithmic browsing from the child-facing
            experience. Every episode remains connected to its original YouTube upload.
          </p>
        </div>
        <div className="card-slab overflow-hidden rounded-[2.5rem] border-4" style={{ transform: "rotate(1.5deg)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/grown-ups.png"
            alt="A parent and child watching TOI Kids together on the couch"
            className="block w-full"
          />
        </div>
      </header>

      {/* How views help creators */}
      <section className="mt-16">
        <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">
          How watching here <span className="text-coral">respects creators</span>
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <div
              key={step.title}
              className={`card-slab rounded-3xl bg-paper p-6 ${i === 1 ? "md:-rotate-1" : i === 2 ? "md:rotate-1" : ""} transition-transform duration-300 hover:rotate-0`}
            >
              <span
                className="card-slab-sm grid h-12 w-12 place-items-center rounded-2xl text-white"
                style={{ backgroundColor: step.color }}
              >
                <step.icon className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm font-bold leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Authenticated control room */}
      <section className="mt-16" id="control-room">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              The family <span className="text-tangerine">control room</span>
            </h2>
            <p className="mt-2 text-sm font-bold text-ink-soft">
              Live stats from your shelf, plus the power to add new finds.
            </p>
          </div>
          <form action={logoutAdminAction}>
            <button
              type="submit"
              className="btn-slab inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 font-display text-sm font-semibold"
            >
              <LogOut className="h-4 w-4 text-coral" />
              Sign out
            </button>
          </form>
        </div>
        <div className="mt-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Clapperboard, color: "#FF6B6B", label: "Channels on the shelf", value: String(stats.shows) },
                { icon: Eye, color: "#2EC4B6", label: "Episodes to explore", value: String(stats.episodes) },
                { icon: Activity, color: "#8467E8", label: "Plays on TOI Kids", value: stats.plays.toLocaleString() },
                { icon: HandHeart, color: "#6FBF44", label: "Videos use the original upload", value: "Official" },
              ].map((card) => (
                <div key={card.label} className="card-slab rounded-3xl bg-paper p-5">
                  <span
                    className="card-slab-sm grid h-10 w-10 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: card.color }}
                  >
                    <card.icon className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <p className="mt-3 font-display text-3xl font-bold">{card.value}</p>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-widest text-ink-soft">
                    {card.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {/* Top episodes */}
              <div className="card-slab rounded-3xl bg-paper p-6">
                <h3 className="font-display text-xl font-semibold">Most-loved on your shelf</h3>
                {stats.top.length === 0 ? (
                  <p className="mt-3 text-sm font-bold text-ink-soft">
                    No plays logged yet — press play on any episode and come back.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {stats.top.map((t) => (
                      <li key={t.id} className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbUrl(t.youtubeId, "mq")}
                          alt=""
                          className="h-10 w-16 shrink-0 rounded-lg border-2 border-ink object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-extrabold">{t.title}</p>
                          <p className="truncate text-xs font-bold text-ink-soft">{t.showTitle}</p>
                          <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full border border-ink bg-cream">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${Math.max(8, (t.plays / maxTop) * 100)}%`, backgroundColor: t.accent }}
                            />
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 text-xs font-extrabold">
                          {t.plays}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Recent plays */}
              <div className="card-slab rounded-3xl bg-paper p-6">
                <h3 className="inline-flex items-center gap-2 font-display text-xl font-semibold">
                  <History className="h-5 w-5 text-sky" /> Recent plays
                </h3>
                {stats.recent.length === 0 ? (
                  <p className="mt-3 text-sm font-bold text-ink-soft">
                    Quiet so far. The first play will show up here.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-2.5">
                    {stats.recent.map(({ play, episode, show }) => (
                      <li
                        key={play.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border-2 border-ink/10 bg-cream px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-extrabold">{episode.title}</p>
                          <p className="text-xs font-bold" style={{ color: show.accent }}>
                            {show.title}
                          </p>
                        </div>
                        <span className="shrink-0 text-[11px] font-extrabold text-ink-soft">
                          {play.playedAt.toLocaleString("en-GB", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Review shelf: imported channels waiting for verification */}
            <div className="mt-8 card-slab rounded-3xl bg-paper p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="inline-flex items-center gap-2 font-display text-xl font-semibold">
                  <Hourglass className="h-5 w-5 text-tangerine" />
                  Review shelf
                </h3>
                <span className="rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-extrabold">
                  {pendingShows.length} waiting
                </span>
              </div>
              <p className="mt-1.5 text-sm font-bold leading-relaxed text-ink-soft">
                Imported channels park here, invisible to kids. Watch a few episodes, check the
                channel is right for your family, then make it live.
              </p>
              {pendingShows.length === 0 ? (
                <p className="mt-4 rounded-2xl border-2 border-dashed border-ink/25 bg-cream p-4 text-sm font-bold text-ink-soft">
                  Nothing waiting — the shelf kids see is exactly what you&apos;ve verified.
                </p>
              ) : (
                <ul className="mt-5 space-y-3">
                  {pendingShows.map((show) => (
                    <li
                      key={show.id}
                      className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink/15 bg-cream p-3.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={show.episodes[0] ? thumbUrl(show.episodes[0].youtubeId, "mq") : ""}
                        alt=""
                        className="h-12 w-20 shrink-0 rounded-xl border-2 border-ink object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-base font-semibold">{show.title}</p>
                        <p className="text-xs font-bold text-ink-soft">
                          {show.episodes.length} episodes · ages {show.ageMin}–{show.ageMax}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <form action={setShowLiveAction}>
                          <input type="hidden" name="showId" value={show.id} />
                          <button
                            type="submit"
                            className="btn-slab inline-flex items-center gap-1.5 rounded-full bg-leaf px-4 py-2 font-display text-xs font-semibold text-white"
                          >
                            <CheckCheck className="h-4 w-4" /> Make live
                          </button>
                        </form>
                        <form action={removeShowAction}>
                          <input type="hidden" name="showId" value={show.id} />
                          <button
                            type="submit"
                            className="btn-slab inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 font-display text-xs font-semibold text-white"
                          >
                            <Trash2 className="h-4 w-4" /> Remove
                          </button>
                        </form>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-2">
              <AddChannelForm />
              <AddVideoForm shows={showOptions} />
            </div>
          </div>
      </section>

      {/* Rules & habits */}
      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <div className="card-slab rounded-3xl bg-ink p-7 text-cream">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <ListChecks className="h-6 w-6 text-sun" /> Our shelf rules
          </h3>
          <ul className="mt-5 space-y-3">
            {RULES.map((rule) => (
              <li key={rule} className="flex gap-3 text-sm font-bold leading-relaxed text-cream/90">
                <Rabbit className="mt-0.5 h-4 w-4 shrink-0 text-berry" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
        <div className="card-slab rounded-3xl bg-paper p-7">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <Timer className="h-6 w-6 text-grape" /> Screen-time habits we love
          </h3>
          <ul className="mt-5 space-y-4">
            {[
              { t: "Co-watch when you can", d: "A show shared is a show remembered — and questioned, giggled at, learned from." },
              { t: "The one-more-show ritual", d: "Announce it, watch it, close the laptop. The Wind-Down shelf is built for exactly this." },
              { t: "Charge the tablet outside the bedroom", d: "The oldest trick, still undefeated." },
              { t: "Follow the creators", d: "Loved a show? Visit their channel from the episode page — subscriptions mean the world to them." },
            ].map((h) => (
              <li key={h.t} className="rounded-2xl border-2 border-ink/10 bg-cream p-4">
                <p className="font-display text-base font-semibold">{h.t}</p>
                <p className="mt-1 text-sm font-bold leading-relaxed text-ink-soft">{h.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
