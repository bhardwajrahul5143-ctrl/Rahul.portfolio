"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group holo-card flex flex-col overflow-hidden rounded-2xl"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
        {project.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-ion/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ion ring-1 ring-ion/40">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-xs text-[var(--text-muted)]">{project.year}</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-plasma">
            {project.category}
          </span>
        </div>
        <h3 className="mb-2 font-[family-name:var(--font-syne)] text-xl font-bold">
          {project.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.description}
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[var(--border-color)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ion/10 px-4 py-2 font-mono text-xs text-ion ring-1 ring-ion/30 transition hover:bg-ion/20"
            >
              Live Demo →
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--border-color)] px-4 py-2 font-mono text-xs text-[var(--text-muted)] transition hover:border-ion/40 hover:text-ion"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
