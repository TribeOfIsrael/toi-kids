"use client";

import { Eye, EyeOff, KeyRound, Loader2, LockKeyhole } from "lucide-react";
import { useActionState, useState } from "react";
import {
  loginAdminAction,
  type LoginState,
} from "@/app/grown-ups/auth-actions";

const initialState: LoginState = { status: "idle", message: "" };

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAdminAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="mt-6 space-y-4">
      <div>
        <label
          htmlFor="admin-password"
          className="text-xs font-extrabold uppercase tracking-widest text-ink-soft"
        >
          Admin password
        </label>
        <div className="card-slab-sm mt-1.5 flex items-center gap-2 rounded-2xl bg-cream p-2 pl-4">
          <KeyRound className="h-5 w-5 shrink-0 text-grape" />
          <input
            id="admin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            autoFocus
            minLength={12}
            className="w-full bg-transparent py-2 font-display text-base font-semibold outline-none placeholder:text-ink-soft/40"
            placeholder="Your private password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-2xl border-2 border-ink bg-[#FFE3E0] p-3 text-sm font-extrabold text-coral">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-slab flex w-full items-center justify-center gap-2 rounded-2xl bg-grape px-6 py-3.5 font-display text-lg font-semibold text-white disabled:opacity-60"
      >
        {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <LockKeyhole className="h-5 w-5" />}
        {pending ? "Opening…" : "Open the control room"}
      </button>
    </form>
  );
}
