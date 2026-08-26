import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How TOI Kids handles information and third-party YouTube playback.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Link href="/parents" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink-soft hover:text-coral">
        <ArrowLeft className="h-4 w-4" /> Parents&apos; corner
      </Link>
      <article className="card-slab mt-6 rounded-[2rem] bg-paper p-7 sm:p-10">
        <span className="card-slab-sm inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-1.5 font-display text-sm font-semibold text-white">
          <ShieldCheck className="h-4 w-4" /> Privacy notice
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold">Privacy at TOI Kids</h1>
        <p className="mt-2 text-sm font-bold text-ink-soft">Last updated: 22 August 2026</p>

        <div className="mt-8 space-y-7 text-sm font-bold leading-relaxed text-ink-soft">
          <section>
            <h2 className="font-display text-xl font-semibold text-ink">The short version</h2>
            <p className="mt-2">
              TOI Kids does not offer child accounts and does not ask children for names,
              email addresses, photos, messages, location or other profile information. We
              do not run our own advertising or behavioral analytics.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Information this site stores</h2>
            <p className="mt-2">
              When an episode starts, TOI Kids stores the episode identifier and the time of
              the play so the private administrator dashboard can show anonymous popularity
              totals. The application database does not attach that record to a child, name,
              account or profile. Search terms are not saved by the TOI Kids application.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Administrator session</h2>
            <p className="mt-2">
              The private control room uses one necessary, HTTP-only session cookie after the
              administrator signs in. It expires after 12 hours and is not used for advertising
              or child tracking.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">YouTube and Google</h2>
            <p className="mt-2">
              Episode thumbnails come from YouTube. The full YouTube player is loaded after a
              viewer chooses an episode and presses play. At that point Google/YouTube may
              receive network, device, playback, cookie and advertising information under its
              own policies. TOI Kids does not control YouTube&apos;s data processing, ads or view
              validation.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-cream px-3 py-1.5 text-xs text-ink hover:bg-sun">
                Google Privacy Policy <ExternalLink className="h-3 w-3" />
              </a>
              <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-cream px-3 py-1.5 text-xs text-ink hover:bg-sun">
                YouTube Terms <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Hosting logs</h2>
            <p className="mt-2">
              The hosting and database providers may temporarily process technical logs such as
              IP addresses, timestamps and error information to deliver and secure the service.
              Their own privacy terms apply.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Parents and guardians</h2>
            <p className="mt-2">
              Children should use TOI Kids with a parent or guardian. If you believe personal
              information has been submitted or exposed through this service, contact the person
              or organization that shared this TOI Kids website with your family and request its
              removal.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
