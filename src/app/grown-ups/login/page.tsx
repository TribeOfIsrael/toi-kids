import type { Metadata } from "next";
import { ArrowLeft, LockKeyhole, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Grown-ups' sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/grown-ups");

  return (
    <main className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink-soft hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={3} />
        Back to the kids&apos; shelf
      </Link>

      <section className="card-slab mt-6 rounded-[2rem] bg-paper p-7 sm:p-8">
        <span className="card-slab-sm mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-grape text-white">
          <LockKeyhole className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <div className="mt-5 text-center">
          <h1 className="font-display text-2xl font-bold">Grown-ups only</h1>
          <p className="mt-2 text-sm font-bold leading-relaxed text-ink-soft">
            The control room can publish and remove shows, so it&apos;s protected with your
            private administrator password.
          </p>
        </div>

        <AdminLoginForm />

        <p className="mt-5 flex items-start gap-2 rounded-2xl border-2 border-dashed border-ink/25 bg-cream p-3 text-xs font-bold leading-relaxed text-ink-soft">
          <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" />
          Your password stays on the server. Successful sign-ins use a secure,
          HTTP-only session cookie that expires after 12 hours.
        </p>
      </section>
    </main>
  );
}
