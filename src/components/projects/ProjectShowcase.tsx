"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, projectCategories } from "@/data/projects";
import type { ProjectCategory } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

export function ProjectShowcase() {
  const [category, setCategory] = useState<ProjectCategory>("all");

  const filtered =
    category === "all" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Project categories"
      >
        {projectCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={category === cat.id}
            onClick={() => setCategory(cat.id)}
            className={cn(
              "rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition",
              category === cat.id
                ? "bg-ion/15 text-ion ring-1 ring-ion/40"
                : "border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-20 text-center font-mono text-sm text-[var(--text-muted)]">
          No projects in this dimension yet.
        </p>
      )}
    </div>
  );
}
