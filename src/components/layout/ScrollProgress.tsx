"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div
      className="fixed left-0 top-0 z-[100] h-[2px] origin-left bg-gradient-to-r from-ion via-plasma to-aurora"
      style={{ width: `${progress * 100}%`, scaleX: progress }}
      aria-hidden
    />
  );
}
