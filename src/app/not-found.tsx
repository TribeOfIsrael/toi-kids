import { Compass, Ghost } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <div className="card-slab overflow-hidden rounded-[2.5rem] border-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/toi-mascot.png" alt="TOI the mascot looking confused" className="w-72" />
      </div>
      <h1 className="mt-8 font-display text-4xl font-bold sm:text-5xl">
        This shelf is <span className="text-coral">empty!</span>
      </h1>
      <p className="mt-3 text-base font-bold text-ink-soft">
        Either the episode wandered off to play, or this link had a little tumble.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="btn-slab inline-flex items-center gap-2 rounded-2xl bg-coral px-6 py-3 font-display text-base font-semibold text-white"
        >
          <Compass className="h-5 w-5" />
          Back to the shows
        </Link>
        <Link
          href="/search"
          className="btn-slab inline-flex items-center gap-2 rounded-2xl bg-paper px-6 py-3 font-display text-base font-semibold"
        >
          <Ghost className="h-5 w-5 text-grape" />
          Search instead
        </Link>
      </div>
    </main>
  );
}
