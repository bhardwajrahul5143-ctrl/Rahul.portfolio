"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function LoadingOrbit({
  fullScreen = false,
}: {
  fullScreen?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center",
        fullScreen ? "min-h-screen" : "min-h-[40vh]"
      )}
      role="status"
      aria-label="Loading"
    >
      <div className="relative h-16 w-16">
        <motion.div
          className="absolute inset-0 rounded-full border border-ion/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border border-plasma/40"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-4 rounded-full bg-ion/60"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>
    </div>
  );
}
