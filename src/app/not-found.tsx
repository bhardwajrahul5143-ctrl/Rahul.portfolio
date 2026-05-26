import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-8xl font-bold text-ion/30">404</p>
      <h1 className="font-[family-name:var(--font-syne)] text-3xl font-bold">
        Sector Not Found
      </h1>
      <p className="max-w-md text-[var(--text-muted)]">
        This coordinate does not exist in Rahul Kumar&apos;s universe.
      </p>
      <Link
        href="/"
        className="rounded-full border border-ion/40 bg-ion/10 px-8 py-3 font-mono text-sm text-ion transition hover:bg-ion/20"
      >
        Return to Origin
      </Link>
    </div>
  );
}
