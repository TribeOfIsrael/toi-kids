import { CSSProperties, ReactNode } from "react";

export function Cloud({
  className = "",
  style,
  slow = false,
}: {
  className?: string;
  style?: CSSProperties;
  slow?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 220 120"
      aria-hidden
      className={`pointer-events-none absolute ${slow ? "animate-drift-slow" : "animate-drift"} ${className}`}
      style={style}
    >
      <path
        d="M46 96c-26 0-40-15-40-33 0-16 12-29 27-32C40 12 58 2 80 2c24 0 44 13 52 32 6-4 13-6 21-6 22 0 40 16 40 36s-18 32-40 32H46z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SquiggleDivider({ color = "#2F2A3C", flip = false }: { color?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      aria-hidden
      className={`block h-6 w-full ${flip ? "rotate-180" : ""}`}
    >
      <path
        d="M0 20 Q 37.5 0 75 20 T 150 20 T 225 20 T 300 20 T 375 20 T 450 20 T 525 20 T 600 20 T 675 20 T 750 20 T 825 20 T 900 20 T 975 20 T 1050 20 T 1125 20 T 1200 20"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Marquee({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee items-center gap-8 pr-8">
        {children}
        {children}
      </div>
    </div>
  );
}

export function Sticker({
  children,
  className = "",
  rotate = -3,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      className={`card-slab-sm inline-flex items-center gap-1.5 rounded-full bg-sun px-4 py-1.5 font-display text-sm font-semibold ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
