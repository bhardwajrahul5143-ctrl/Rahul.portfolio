"use client";

/** Film grain layer — adds tactile depth, breaks flat digital gradients */
export function GrainOverlay() {
  return <div className="grain-layer pointer-events-none fixed inset-0 z-[1]" aria-hidden />;
}
