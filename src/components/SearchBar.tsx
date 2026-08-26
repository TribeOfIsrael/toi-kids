"use client";

import { Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const SUGGESTIONS = [
  "Jesus",
  "pray",
  "dance",
  "alphabet",
  "forgive",
  "love",
  "courage",
  "puppy",
];

export function SearchBar({ initialQ = "" }: { initialQ?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = q.trim();
    if (value) router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <div className="w-full">
      <form onSubmit={submit} className="card-slab flex items-center gap-2 rounded-full bg-paper p-2 pl-5">
        <Search className="h-6 w-6 shrink-0 text-ink-soft" strokeWidth={3} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search sharks, spaceships, sing-alongs…"
          className="w-full bg-transparent font-display text-lg font-medium outline-none placeholder:text-ink-soft/50"
          aria-label="Search shows and episodes"
        />
        <button
          type="submit"
          className="btn-slab inline-flex shrink-0 items-center gap-2 rounded-full bg-coral px-5 py-2.5 font-display text-base font-semibold text-white"
        >
          <Sparkles className="h-4 w-4" />
          <span className="hidden sm:inline">Find it</span>
        </button>
      </form>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">Try:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => {
              setQ(s);
              router.push(`/search?q=${encodeURIComponent(s)}`);
            }}
            className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-extrabold transition-transform hover:-translate-y-0.5 hover:bg-sun"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
