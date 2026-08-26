import { Clapperboard, HeartHandshake, Home, Search } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";

const NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shows", label: "All Shows", icon: Clapperboard },
  { href: "/search", label: "Search", icon: Search },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-1.5 sm:gap-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-full border-[3px] border-transparent px-2.5 py-1.5 font-display text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper sm:px-4"
            >
              <item.icon className="h-4 w-4" strokeWidth={2.75} />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
          <Link
            href="/parents"
            className="btn-slab ml-1 inline-flex items-center gap-1.5 rounded-full bg-sky px-3.5 py-1.5 font-display text-sm font-semibold text-white sm:px-4"
          >
            <HeartHandshake className="h-4 w-4" strokeWidth={2.75} />
            <span className="hidden md:inline">Grown-Ups</span>
            <span className="md:hidden">Info</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
