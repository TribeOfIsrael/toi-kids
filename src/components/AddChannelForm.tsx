"use client";

import { CircleCheck, Satellite, Loader2, TriangleAlert, Tv } from "lucide-react";
import { useActionState } from "react";
import { addChannelAction, AddChannelState } from "@/app/grown-ups/actions";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/catalog";

const initialState: AddChannelState = { status: "idle", message: "" };

export function AddChannelForm() {
  const [state, formAction, pending] = useActionState(addChannelAction, initialState);

  return (
    <div className="card-slab rounded-3xl bg-paper p-6 sm:p-7">
      <h3 className="inline-flex items-center gap-2 font-display text-xl font-semibold">
        <Satellite className="h-5 w-5 text-sky" />
        Import a whole channel
      </h3>
      <p className="mt-1.5 text-sm font-bold leading-relaxed text-ink-soft">
        Paste any YouTube channel link, @handle, or one of its video links. We pull in its
        newest regular uploads — it lands on the <strong>review shelf</strong> and only goes
        live after you verify it.
      </p>
      <form action={formAction} className="mt-5 space-y-4">
        <div>
          <label htmlFor="channel-url" className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">
            Channel or video link
          </label>
          <div className="card-slab-sm mt-1.5 flex items-center gap-2 rounded-2xl bg-cream p-2 pl-4">
            <Tv className="h-4 w-4 shrink-0 text-ink-soft" />
            <input
              id="channel-url"
              name="url"
              required
              placeholder="https://www.youtube.com/@Blippi — or any of its video links"
              className="w-full bg-transparent py-1.5 font-mono text-sm font-bold outline-none placeholder:text-ink-soft/40"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="channel-category" className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">
              Shelf section
            </label>
            <select
              id="channel-category"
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
          <div>
            <label htmlFor="age-min" className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">
              Age from
            </label>
            <input
              id="age-min"
              name="ageMin"
              type="number"
              min={0}
              max={12}
              defaultValue={2}
              className="card-slab-sm mt-1.5 w-full rounded-2xl bg-cream px-4 py-3 font-display text-sm font-semibold outline-none"
            />
          </div>
          <div>
            <label htmlFor="age-max" className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">
              Age to
            </label>
            <input
              id="age-max"
              name="ageMax"
              type="number"
              min={0}
              max={12}
              defaultValue={6}
              className="card-slab-sm mt-1.5 w-full rounded-2xl bg-cream px-4 py-3 font-display text-sm font-semibold outline-none"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={pending}
          className="btn-slab inline-flex items-center gap-2 rounded-2xl bg-sky px-6 py-3 font-display text-base font-semibold text-white disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Satellite className="h-5 w-5" />}
          {pending ? "Talking to YouTube…" : "Import to review shelf"}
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
              {state.channelTitle && (
                <>
                  <span className="font-display font-semibold">
                    &ldquo;{state.channelTitle}&rdquo;
                  </span>{" "}
                  — {state.imported} episodes imported.{" "}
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
