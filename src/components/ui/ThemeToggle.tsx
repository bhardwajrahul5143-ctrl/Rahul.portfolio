"use client";

import { motion } from "framer-motion";
import { useThemeContext } from "@/components/providers/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle, mounted } = useThemeContext();

  if (!mounted) {
    return <div className="h-10 w-10 rounded-full bg-[var(--bg-card)]" aria-hidden />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] backdrop-blur-md transition hover:border-ion/50"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        className="text-lg"
      >
        {theme === "dark" ? "☀" : "☾"}
      </motion.span>
    </button>
  );
}
