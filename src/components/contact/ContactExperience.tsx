"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";
import type { ContactFormData } from "@/types";

type FormStatus = "idle" | "loading" | "success" | "error";

type FieldErrors = Partial<Record<keyof ContactFormData, string[]>>;

const initialForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactExperience() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const update = (field: keyof ContactFormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    setErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setMessage(data.message ?? "Transmission failed. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message);
      setForm(initialForm);
    } catch {
      setStatus("error");
      setMessage("Network error. Check your connection and retry.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition focus:border-ion/50 focus:ring-1 focus:ring-ion/30";

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-muted)]">
          Ready to collaborate on something ambitious? Send a transmission and
          expect a response within 48 hours.
        </p>
        <dl className="space-y-4 font-mono text-sm">
          <div>
            <dt className="text-[var(--text-muted)]">Email</dt>
            <dd>
              <a href={`mailto:${profile.email}`} className="text-ion hover:underline">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Location</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Status</dt>
            <dd className="text-aurora">{profile.availability}</dd>
          </div>
        </dl>
        <div className="mt-8 flex gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] transition hover:text-ion"
            aria-label="GitHub"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] transition hover:text-ion"
            aria-label="LinkedIn"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="holo-card space-y-4 rounded-2xl p-6" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1 block font-mono text-xs text-[var(--text-muted)]">
              Name *
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClass}
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-xs text-magma">
                {errors.name[0]}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block font-mono text-xs text-[var(--text-muted)]">
              Email *
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClass}
              required
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-magma">{errors.email[0]}</p>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="subject" className="mb-1 block font-mono text-xs text-[var(--text-muted)]">
            Subject *
          </label>
          <input
            id="subject"
            type="text"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className={inputClass}
            required
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-magma">{errors.subject[0]}</p>
          )}
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block font-mono text-xs text-[var(--text-muted)]">
            Message *
          </label>
          <textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            className={inputClass}
            required
          />
          {errors.message && (
            <p className="mt-1 text-xs text-magma">{errors.message[0]}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-xl bg-ion py-3.5 font-mono text-sm font-medium text-void transition hover:shadow-[0_0_30px_rgba(34,211,238,0.35)] disabled:opacity-60"
        >
          {status === "loading" ? "Transmitting..." : "Send Transmission"}
        </button>

        <AnimatePresence>
          {message && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`text-center font-mono text-sm ${
                status === "success" ? "text-aurora" : "text-magma"
              }`}
              role="status"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
