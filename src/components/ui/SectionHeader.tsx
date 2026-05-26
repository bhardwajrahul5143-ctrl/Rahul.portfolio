"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";

type SectionHeaderProps = {
  index: string;
  title: string;
  subtitle: string;
};

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  const { ref, inView } = useInView(0.2);

  return (
    <header ref={ref as React.RefObject<HTMLElement>} className="mb-16 max-w-3xl">
      <motion.span
        className="mb-4 block font-mono text-xs tracking-[0.4em] text-ion"
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {index}
      </motion.span>
      <motion.h2
        className="mb-4 font-[family-name:var(--font-syne)] text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title}
      </motion.h2>
      <motion.p
        className="text-lg leading-relaxed text-[var(--text-muted)]"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {subtitle}
      </motion.p>
    </header>
  );
}
