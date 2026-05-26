"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { profile } from "@/data/profile";

const StarFieldScene = dynamic(
  () => import("./StarFieldScene").then((m) => m.StarFieldScene),
  { ssr: false, loading: () => <div className="absolute inset-0 bg-void" /> }
);

export function UniverseIntro() {
  const containerRef = useRef<HTMLElement>(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setIntroComplete(true);
        setTimeout(() => setShowContent(true), 400);
      },
    });

    tl.from(".intro-scanline", {
      scaleY: 0,
      transformOrigin: "top",
      duration: 1.2,
      ease: "power3.inOut",
    })
      .from(
        ".intro-flash",
        { opacity: 1, duration: 0.3, ease: "power2.out" },
        "-=0.4"
      )
      .to(".intro-flash", { opacity: 0, duration: 0.8 })
      .from(".intro-title-char", {
        y: 80,
        opacity: 0,
        rotateX: -40,
        stagger: 0.04,
        duration: 0.9,
        ease: "power4.out",
      })
      .from(
        ".intro-sub",
        { opacity: 0, y: 20, duration: 0.6 },
        "-=0.3"
      )
      .from(
        ".intro-cta",
        { opacity: 0, scale: 0.9, duration: 0.5 },
        "-=0.2"
      );

    return () => {
      tl.kill();
    };
  }, []);

  const titleChars = profile.name.split("");

  const enterUniverse = () => {
    document.getElementById("galaxy")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="intro"
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
      aria-label="Introduction"
    >
      <div className="absolute inset-0 z-0">
        <StarFieldScene />
      </div>

      {/* Cinematic scanline */}
      <div className="intro-scanline pointer-events-none absolute inset-x-0 top-0 z-20 h-full bg-gradient-to-b from-ion/20 via-transparent to-transparent opacity-60" />
      <div className="intro-flash pointer-events-none absolute inset-0 z-20 bg-white" />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030712_75%)]" />

      <div className="relative z-30 flex flex-col items-center px-6 text-center">
        <motion.p
          className="intro-sub mb-6 font-mono text-[10px] uppercase tracking-[0.5em] text-ion/80"
          initial={{ opacity: 0 }}
          animate={showContent ? { opacity: 1 } : {}}
        >
          Digital Universe · Est. 2017
        </motion.p>

        <h1 className="mb-2 perspective-[800px] font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl">
          {titleChars.map((char, i) => (
            <span
              key={`${char}-${i}`}
              className="intro-title-char inline-block"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #e2e8f0 0%, #22d3ee 50%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <p className="intro-sub mb-2 font-mono text-sm text-plasma md:text-base">
          {profile.title}
        </p>
        <p className="intro-sub mx-auto mb-10 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
          {profile.tagline}
        </p>

        <div className="intro-cta flex flex-col items-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={enterUniverse}
            className="group relative overflow-hidden rounded-full bg-ion px-8 py-3.5 font-mono text-sm font-medium text-void transition hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]"
          >
            <span className="relative z-10">Enter the Universe</span>
            <span className="absolute inset-0 -translate-x-full bg-white/20 transition group-hover:translate-x-full duration-500" />
          </button>
          <button
            type="button"
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-full border border-[var(--border-color)] px-8 py-3.5 font-mono text-sm text-[var(--text-muted)] transition hover:border-ion/50 hover:text-ion"
          >
            Transmit Signal
          </button>
        </div>

        <AnimatePresence>
          {introComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-20 flex flex-col items-center gap-2"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                Scroll to explore
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="h-8 w-[1px] bg-gradient-to-b from-ion to-transparent"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Coordinate readout */}
      <div className="absolute bottom-8 left-8 z-30 hidden font-mono text-[10px] text-[var(--text-muted)] md:block">
        <p>LAT 12.9716° N</p>
        <p>LNG 77.5946° E</p>
        <p className="mt-2 text-ion/60">BENGALURU · IN</p>
      </div>
      <div className="absolute bottom-8 right-8 z-30 hidden font-mono text-[10px] text-[var(--text-muted)] md:block">
        <p>SYS.STATUS: ONLINE</p>
        <p>RENDER: WEBGL</p>
        <p className="mt-2 text-aurora/60">BUILD 3.7.1</p>
      </div>
    </section>
  );
}
