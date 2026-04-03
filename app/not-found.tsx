import Link from "next/link";

export default function NotFound() {
  return (
    <main className="safe-px safe-pb safe-pt keyboard-safe flex min-h-screen items-center justify-center">
      <div className="surface-strong mx-auto max-w-md p-8 text-center">
        <div className="eyebrow">Page missing</div>
        <h1 className="mt-5 text-3xl">That route is out of range.</h1>
        <p className="mt-3">
          The page may have moved, expired, or never existed. Jump back into the
          catalog and finish your top-up in a few taps.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          >
            Home
          </Link>
          <Link
            href="/catalog"
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Browse games
          </Link>
        </div>
      </div>
    </main>
  );
}
