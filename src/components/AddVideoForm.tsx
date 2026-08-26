"use client";

import { CircleCheck, Link2, Loader2, PlusCircle, TriangleAlert } from "lucide-react";
import { useActionState } from "react";
import { addVideoAction, AddVideoState } from "@/app/grown-ups/actions";
import { CATEGORY_ORDER, CATEGORY_META } from "@/lib/catalog";

const initialState: AddVideoState = { status: "idle", message: "" };

export function AddVideoForm({
  shows,
}: {
  shows: { id: string; title: string; accent: string }[];
}) {
  const [state, formAction, pending] = useActionState(addVideoAction, initialState);

  return (
    <div className="card-slab rounded-3xl bg-paper p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold">
        Add a YouTube find to the shelf
      </h3>
      <p className="mt-1.5 text-sm font-bold leading-relaxed text-ink-soft">
        Paste any YouTube kids&apos; video link. We fetch the real title and keep playback
        connected to the creator&apos;s official upload. YouTube validates views under its policies.
      </p>
      <form action={formAction} className="mt-5 space-y-4">
        <div>
          <label htmlFor="url" className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">
            YouTube link
          </label>
          <div className="card-slab-sm mt-1.5 flex items-center gap-2 rounded-2xl bg-cream p-2 pl-4">
            <Link2 className="h-4 w-4 shrink-0 text-ink-soft" />
            <input
              id="url"
              name="url"
              required
              placeholder="https://www.youtube.com/watch?v=…"
              className="w-full bg-transparent py-1.5 font-mono text-sm font-bold outline-none placeholder:text-ink-soft/40"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="showId" className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">
              Channel on the shelf
            </label>
            <select
              id="showId"
              name="showId"
              required
              className="card-slab-sm mt-1.5 w-full rounded-2xl bg-cream px-4 py-3 font-display text-sm font-semibold outline-none"
            >
              {shows.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="category" className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">
              Shelf section
            </label>
            <select
              id="category"
              name="category"
              className="card-slab-sm mt-1.5 w-full rounded-2xl bg-cream px-4 py-3 font-display text-sm font-semibold outline-none"
            >
              {CATEGORY_ORDER.map((key) => (
                <option key={key} value={key}>
                  {CATEGORY_META[key].label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={pending}
          className="btn-slab inline-flex items-center gap-2 rounded-2xl bg-leaf px-6 py-3 font-display text-base font-semibold text-white disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <PlusCircle className="h-5 w-5" />}
          {pending ? "Checking with YouTube…" : "Add to TOI Kids"}
        </button>
        {state.status !== "idle" && (
          <p
            className={`flex items-start gap-2 rounded-2xl border-2 border-ink p-3.5 text-sm font-bold ${
              state.status === "ok" ? "bg-[#E7F7E2]" : "bg-[#FFE3E0]"
            }`}
          >
            {state.status === "ok" ? (
              <CircleCheck className="h-5 w-5 shrink-0 text-leaf" />
            ) : (
              <TriangleAlert className="h-5 w-5 shrink-0 text-coral" />
            )}
            <span>
              {state.videoTitle && (
                <>
                  <span className="font-display font-semibold">&ldquo;{state.videoTitle}&rdquo;</span>{" "}
                  —{" "}
                </>
              )}
              {state.message}
            </span>
          </p>
        )}
      </form>
    </div>
  );
}
