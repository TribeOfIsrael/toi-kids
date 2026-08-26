import type { Metadata } from "next";
import { ArrowLeft, FileCheck } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using the TOI Kids curated viewing service.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Link href="/parents" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink-soft hover:text-coral">
        <ArrowLeft className="h-4 w-4" /> Parents&apos; corner
      </Link>
      <article className="card-slab mt-6 rounded-[2rem] bg-paper p-7 sm:p-10">
        <span className="card-slab-sm inline-flex items-center gap-2 rounded-full bg-grape px-4 py-1.5 font-display text-sm font-semibold text-white">
          <FileCheck className="h-4 w-4" /> Terms of use
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold">Using TOI Kids</h1>
        <p className="mt-2 text-sm font-bold text-ink-soft">Last updated: 22 August 2026</p>

        <div className="mt-8 space-y-7 text-sm font-bold leading-relaxed text-ink-soft">
          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Purpose</h2>
            <p className="mt-2">
              TOI Kids is a curated directory and viewing interface for selected children&apos;s
              videos hosted on YouTube. It is intended for family use with parent or guardian
              supervision.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Third-party content</h2>
            <p className="mt-2">
              Videos, titles, trademarks and thumbnails belong to their respective creators and
              platforms. TOI Kids does not download, own or re-upload those videos. Playback is
              provided by YouTube and is also subject to YouTube&apos;s terms, policies and technical
              availability. TOI Kids is not affiliated with, sponsored by or endorsed by YouTube
              or the featured channels unless explicitly stated.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Views and creator revenue</h2>
            <p className="mt-2">
              The service uses the official YouTube player and original uploads. YouTube alone
              determines whether a playback is a valid view, whether advertising appears, and
              whether a creator receives watch-time credit or revenue. TOI Kids does not promise
              or control those outcomes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Parent responsibility</h2>
            <p className="mt-2">
              Curated content can change or become unavailable, and YouTube may display its own
              controls, notices, advertising or recommendations. Parents and guardians remain
              responsible for deciding whether each video and the amount of screen time are
              appropriate for their child.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Acceptable use</h2>
            <p className="mt-2">
              Do not attempt to bypass administrator access, disrupt the service, scrape it at
              excessive volume, misuse creator content, or use TOI Kids in a way that violates
              applicable law or YouTube&apos;s terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Availability</h2>
            <p className="mt-2">
              The service is provided as available. Shows may be added, removed or reordered,
              and videos may stop embedding when a creator or YouTube changes availability.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
