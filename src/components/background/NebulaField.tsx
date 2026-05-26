"use client";

/**
 * CSS-only organic nebula shapes — irregular morphing, desynced timings.
 * Avoids the typical "three purple gradient orbs" AI aesthetic.
 */
export function NebulaField() {
  return (
    <div className="nebula-field pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="nebula nebula-a" />
      <div className="nebula nebula-b" />
      <div className="nebula nebula-c" />
      <div className="nebula-grid" />
      <div className="nebula-vignette" />
    </div>
  );
}
