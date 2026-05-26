"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Universe error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-ion">Signal Lost</p>
      <h1 className="font-[family-name:var(--font-syne)] text-4xl font-bold">
        Dimensional Rift Detected
      </h1>
      <p className="max-w-md text-[var(--text-muted)]">
        Something disrupted the universe. The error has been logged.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-full border border-ion/40 bg-ion/10 px-8 py-3 font-mono text-sm text-ion transition hover:bg-ion/20"
      >
        Reinitialize Universe
      </button>
    </div>
  );
}
