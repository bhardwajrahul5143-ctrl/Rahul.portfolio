"use client";

import { profile } from "@/data/profile";

export function UniverseFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-color)] px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-[family-name:var(--font-syne)] text-lg font-bold">
            {profile.name}
          </p>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Engineered in the digital universe · {year}
          </p>
        </div>
        <div className="flex gap-6 font-mono text-xs text-[var(--text-muted)]">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ion">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ion">
            LinkedIn
          </a>
          <a href={profile.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-ion">
            X
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-ion">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
