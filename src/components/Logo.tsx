import Link from "next/link";

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5"
      aria-label="TOI Kids home"
    >
      <span
        className={`inline-flex items-center justify-center rounded-2xl border-[3px] border-ink bg-coral transition-transform duration-300 group-hover:rotate-[-6deg] ${
          small ? "h-9 w-9" : "h-11 w-11"
        }`}
        style={{ boxShadow: "3px 3px 0 0 var(--color-ink)" }}
      >
        <svg
          viewBox="0 0 64 64"
          className={small ? "h-5 w-5" : "h-6 w-6"}
          aria-hidden
        >
          <line x1="20" y1="18" x2="32" y2="6" stroke="#2F2A3C" strokeWidth="5" strokeLinecap="round" />
          <line x1="44" y1="18" x2="34" y2="9" stroke="#2F2A3C" strokeWidth="5" strokeLinecap="round" />
          <circle cx="37" cy="6" r="4" fill="#FFC93C" stroke="#2F2A3C" strokeWidth="3" />
          <path d="M24 24 L46 33 L24 42 Z" fill="#FFF6EA" stroke="#2F2A3C" strokeWidth="4" strokeLinejoin="round" transform="translate(0 2)" />
        </svg>
      </span>
      <span className={`font-display font-bold leading-none ${small ? "text-xl" : "text-2xl"}`}>
        <span className="text-coral">T</span>
        <span className="text-tangerine">O</span>
        <span className="text-sky">I</span>
        <span className="ml-1.5 inline-block -rotate-3 rounded-lg border-2 border-ink bg-sun px-1.5 py-0.5 align-middle text-[0.62em] font-extrabold tracking-wide">
          KIDS
        </span>
      </span>
    </Link>
  );
}
