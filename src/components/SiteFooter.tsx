import { ExternalLink, ShieldCheck, Star, Tv } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t-[3px] border-ink bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="w-fit rounded-2xl bg-cream p-3 text-ink">
            <Logo small />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/80">
            TOI Kids hand-picks wonderful shows from YouTube and serves them in one
            calm, rabbit-hole-free place. Playback stays on each creator&apos;s official
            YouTube upload.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-cream/25 px-3 py-1 text-xs font-bold">
              <ShieldCheck className="h-3.5 w-3.5 text-leaf" /> No autoplay traps
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-cream/25 px-3 py-1 text-xs font-bold">
              <Star className="h-3.5 w-3.5 text-sun" /> No TOI Kids ads
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-cream/25 px-3 py-1 text-xs font-bold">
              <Tv className="h-3.5 w-3.5 text-sky" /> Official YouTube player
            </span>
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-sun">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm font-bold text-cream/85">
            <li><Link className="hover:text-sun" href="/">Home</Link></li>
            <li><Link className="hover:text-sun" href="/shows">All shows</Link></li>
            <li><Link className="hover:text-sun" href="/search">Search</Link></li>
            <li><Link className="hover:text-sun" href="/parents">For parents</Link></li>
            <li><Link className="hover:text-sun" href="/privacy">Privacy</Link></li>
            <li><Link className="hover:text-sun" href="/terms">Terms</Link></li>
            <li><Link className="hover:text-sun" href="/grown-ups/login">Admin sign in</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-sky">Fair play promise</h3>
          <p className="mt-3 text-sm leading-relaxed text-cream/80">
            Every video uses the creator&apos;s official YouTube upload. YouTube decides
            whether playback qualifies for views, watch time, advertising and creator
            revenue under its own policies.
          </p>
          <Link
            href="/parents"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-coral hover:text-berry"
          >
            Read the parents&apos; guide <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      <div className="border-t border-cream/15 py-4 text-center text-xs font-bold text-cream/50">
        TOI Kids · All shows belong to their creators on YouTube · Made for the tiny humans
      </div>
    </footer>
  );
}
