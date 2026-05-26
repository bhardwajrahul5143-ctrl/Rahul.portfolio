"use client";

import { achievements, certificates, milestones } from "@/data/achievements";
import { useInView } from "@/hooks/useInView";
import { useCounter } from "@/hooks/useCounter";
import { motion } from "framer-motion";

function StatCard({
  label,
  value,
  suffix = "",
  prefix = "",
}: {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const { ref, inView } = useInView(0.3);
  const count = useCounter(value, 2200, inView, value % 1 !== 0 ? 1 : 0);

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="holo-card rounded-2xl p-6 text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      <p className="font-[family-name:var(--font-syne)] text-4xl font-bold text-ion md:text-5xl">
        {prefix}
        {count}
        {suffix}
      </p>
      <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
        {label}
      </p>
    </motion.div>
  );
}

export function AchievementVault() {
  const { ref, inView } = useInView(0.1);

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {achievements.map((a) => (
          <StatCard
            key={a.id}
            label={a.label}
            value={a.value}
            suffix={a.suffix}
            prefix={a.prefix}
          />
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="holo-card rounded-2xl p-6"
        >
          <h3 className="mb-6 font-[family-name:var(--font-syne)] text-xl font-bold">
            Certificates
          </h3>
          <ul className="space-y-4">
            {certificates.map((cert) => (
              <li
                key={cert.id}
                className="flex items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4 last:border-0"
              >
                <div>
                  <p className="font-medium">{cert.title}</p>
                  <p className="text-sm text-[var(--text-muted)]">{cert.issuer}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs text-ion">{cert.year}</span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-mono text-[10px] text-plasma hover:underline"
                    >
                      Verify
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="holo-card rounded-2xl p-6"
        >
          <h3 className="mb-6 font-[family-name:var(--font-syne)] text-xl font-bold">
            Milestones
          </h3>
          <ul className="space-y-4">
            {milestones.map((m, i) => (
              <li key={m} className="flex gap-3 text-sm text-[var(--text-muted)]">
                <span className="font-mono text-ion/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {m}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
