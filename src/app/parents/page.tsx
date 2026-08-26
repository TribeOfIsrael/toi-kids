import type { Metadata } from "next";
import {
  ArrowRight,
  CirclePlay,
  ExternalLink,
  HandHeart,
  LockKeyhole,
  MousePointerClick,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "For parents",
  description:
    "How TOI Kids curates YouTube shows, protects the kids' experience, and credits creators.",
};

const STEPS = [
  {
    icon: ShieldCheck,
    color: "#6FBF44",
    title: "A human chooses the shelf",
    body: "Only channels personally approved by the TOI Kids owner appear to children. New channels stay private until they are reviewed.",
  },
  {
    icon: MousePointerClick,
    color: "#8467E8",
    title: "A child chooses to play",
    body: "Videos never begin silently in the background. The child taps a large play button, and the official YouTube player opens in place.",
  },
  {
    icon: HandHeart,
    color: "#FF6B6B",
    title: "The original upload plays",
    body: "TOI Kids does not download or re-upload shows. Playback comes from the creator's YouTube video. YouTube determines valid views, watch time, ads and revenue.",
  },
];

export default function ParentsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <header className="mx-auto max-w-3xl text-center">
        <span className="card-slab-sm inline-flex -rotate-2 items-center gap-2 rounded-full bg-sky px-4 py-1.5 font-display text-sm font-semibold text-white">
          <ShieldCheck className="h-4 w-4" />
          The parents&apos; corner
        </span>
        <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
          A smaller shelf. A calmer <span className="text-grape">choice.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base font-bold leading-relaxed text-ink-soft">
          TOI Kids is a curated front door to a small set of YouTube shows. It removes
          comments, search rabbit holes and the main YouTube recommendation feed from
          the child-facing experience.
        </p>
      </header>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <article
            key={step.title}
            className={`card-slab rounded-3xl bg-paper p-6 ${index === 1 ? "md:-rotate-1" : index === 2 ? "md:rotate-1" : ""}`}
          >
            <span
              className="card-slab-sm grid h-12 w-12 place-items-center rounded-2xl text-white"
              style={{ backgroundColor: step.color }}
            >
              <step.icon className="h-6 w-6" strokeWidth={2.5} />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold">{step.title}</h2>
            <p className="mt-2 text-sm font-bold leading-relaxed text-ink-soft">{step.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="card-slab rounded-3xl bg-ink p-7 text-cream">
          <h2 className="font-display text-2xl font-semibold">What TOI Kids does not do</h2>
          <ul className="mt-5 space-y-3 text-sm font-bold leading-relaxed text-cream/85">
            <li>• No child accounts, profiles, messaging, comments or user uploads.</li>
            <li>• No TOI Kids advertising trackers or personalized ad profiles.</li>
            <li>• No downloading, clipping or re-uploading creators&apos; videos.</li>
            <li>• No guarantee that every YouTube playback qualifies as a monetized view.</li>
          </ul>
        </article>

        <article className="card-slab rounded-3xl bg-paper p-7">
          <h2 className="font-display text-2xl font-semibold">A note about YouTube</h2>
          <p className="mt-3 text-sm font-bold leading-relaxed text-ink-soft">
            When someone presses play, the YouTube player connects to Google/YouTube.
            YouTube may process device, network, playback and advertising information
            under its own terms and privacy policy. Parents should supervise viewing and
            review those policies.
          </p>
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-slab mt-5 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 font-display text-sm font-semibold text-white"
          >
            Google privacy policy <ExternalLink className="h-4 w-4" />
          </a>
        </article>
      </section>

      <section className="card-slab mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-sun p-6 sm:p-7">
        <div className="flex items-start gap-3">
          <LockKeyhole className="mt-1 h-6 w-6 shrink-0" />
          <div>
            <h2 className="font-display text-xl font-semibold">Are you the site administrator?</h2>
            <p className="mt-1 text-sm font-bold text-ink-soft">
              The private control room requires the administrator password.
            </p>
          </div>
        </div>
        <Link
          href="/grown-ups/login"
          className="btn-slab inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 font-display text-sm font-semibold"
        >
          Admin sign in <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <nav className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-extrabold">
        <Link className="rounded-full border-2 border-ink bg-paper px-4 py-2 hover:bg-sun" href="/privacy">
          Privacy notice
        </Link>
        <Link className="rounded-full border-2 border-ink bg-paper px-4 py-2 hover:bg-sun" href="/terms">
          Terms of use
        </Link>
        <a
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-4 py-2 hover:bg-sun"
          href="https://www.youtube.com/t/terms"
          target="_blank"
          rel="noopener noreferrer"
        >
          <CirclePlay className="h-4 w-4 text-coral" /> YouTube terms <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </nav>
    </main>
  );
}
