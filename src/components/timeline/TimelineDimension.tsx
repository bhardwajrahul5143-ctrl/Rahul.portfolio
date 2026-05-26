"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timelineEvents } from "@/data/timeline";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const typeColors = {
  work: "border-ion text-ion",
  education: "border-plasma text-plasma",
  milestone: "border-aurora text-aurora",
};

export function TimelineDimension() {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const scrollWidth = track.scrollWidth - container.clientWidth;

    const tween = gsap.to(track, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top 20%",
        end: () => `+=${scrollWidth + 400}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <div
        ref={trackRef}
        className="flex gap-8 pb-8"
        style={{ width: "max-content" }}
        role="list"
        aria-label="Career timeline"
      >
        {timelineEvents.map((event, index) => (
          <article
            key={event.id}
            role="listitem"
            className="group relative w-[min(85vw,420px)] shrink-0"
          >
            <div className="holo-card flex h-full flex-col rounded-2xl p-6 transition duration-300 group-hover:border-ion/30">
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider",
                    typeColors[event.type]
                  )}
                >
                  {event.type}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <time className="mb-2 block font-mono text-sm text-ion">{event.year}</time>
              <h3 className="mb-1 font-[family-name:var(--font-syne)] text-xl font-bold">
                {event.title}
              </h3>
              <p className="mb-4 font-mono text-xs text-plasma">{event.organization}</p>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                {event.description}
              </p>
              <ul className="space-y-2 border-t border-[var(--border-color)] pt-4">
                {event.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2 text-xs text-[var(--text-muted)]"
                  >
                    <span className="text-ion">→</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Connector node */}
            <div className="absolute -bottom-4 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-ion shadow-[0_0_12px_#22d3ee]" />
          </article>
        ))}
      </div>

      {/* Horizontal rail */}
      <div className="mt-8 h-[2px] w-full bg-gradient-to-r from-transparent via-ion/40 to-transparent" />
      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
        Scroll vertically to traverse horizontally
      </p>
    </div>
  );
}
