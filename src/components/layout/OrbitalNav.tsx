"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "intro", label: "Origin" },
  { id: "galaxy", label: "Galaxy" },
  { id: "timeline", label: "Timeline" },
  { id: "projects", label: "Projects" },
  { id: "terminal", label: "Terminal" },
  { id: "vault", label: "Vault" },
  { id: "contact", label: "Contact" },
];

export function OrbitalNav() {
  const [active, setActive] = useState("intro");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-500",
          scrolled
            ? "border-[var(--border-color)] bg-[var(--bg-card)] shadow-lg shadow-black/20"
            : "border-transparent bg-transparent"
        )}
        aria-label="Main navigation"
      >
        <button
          type="button"
          onClick={() => scrollTo("intro")}
          className="hidden font-[family-name:var(--font-syne)] text-sm font-bold tracking-tight text-ion sm:block"
        >
          RK
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={cn(
                "relative rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition",
                active === item.id
                  ? "text-ion"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-ion/10 ring-1 ring-ion/30"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="rounded-full px-3 py-1.5 font-mono text-xs text-[var(--text-muted)] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "≡"}
        </button>

        <ThemeToggle />
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-4 backdrop-blur-xl md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={cn(
                  "block w-full rounded-lg px-4 py-3 text-left font-mono text-sm uppercase tracking-wider",
                  active === item.id ? "bg-ion/10 text-ion" : "text-[var(--text-muted)]"
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sr-only" aria-live="polite">
        Viewing: {profile.name} — {navItems.find((n) => n.id === active)?.label}
      </div>
    </>
  );
}
