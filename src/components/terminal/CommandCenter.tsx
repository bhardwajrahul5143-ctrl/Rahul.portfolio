"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BOOT_LINES, executeCommand, type TerminalLine } from "@/lib/terminal";

export function CommandCenter() {
  const [lines, setLines] = useState<TerminalLine[]>(BOOT_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const runCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setHistory((h) => [...h, trimmed]);
    setHistoryIndex(-1);

    const newLines: TerminalLine[] = [
      { type: "input", content: `> ${trimmed}` },
      ...executeCommand(trimmed),
    ];

    const navLine = newLines.find((l) => l.content.startsWith("__NAV__"));
    if (navLine) {
      const section = navLine.content.replace("__NAV__", "");
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
      setLines((prev) => [
        ...prev,
        { type: "input", content: `> ${trimmed}` },
        { type: "system", content: `Navigating to sector: ${section}` },
      ]);
      return;
    }

    const clearLine = newLines.find((l) => l.content === "__CLEAR__");
    if (clearLine) {
      setLines(BOOT_LINES);
      return;
    }

    if (trimmed === "resume") {
      const url = process.env.NEXT_PUBLIC_RESUME_URL ?? "/rahul-kumar-resume.pdf";
      window.open(url, "_blank");
    }

    setLines((prev) => [...prev, ...newLines]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    }
  };

  const lineColor = (type: TerminalLine["type"]) => {
    switch (type) {
      case "input":
        return "text-ion";
      case "error":
        return "text-magma";
      case "system":
        return "text-aurora";
      default:
        return "text-[var(--text-muted)]";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[#0a0f1e] shadow-2xl shadow-black/40"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Command center terminal"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-magma/80" />
        <span className="h-3 w-3 rounded-full bg-solar/80" />
        <span className="h-3 w-3 rounded-full bg-aurora/80" />
        <span className="ml-2 font-mono text-xs text-[var(--text-muted)]">
          rk@universe — bash
        </span>
      </div>

      <div className="h-[400px] overflow-y-auto p-4 font-mono text-sm leading-relaxed">
        {lines.map((line, i) => (
          <p key={`${i}-${line.content.slice(0, 20)}`} className={lineColor(line.type)}>
            {line.content}
          </p>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--border-color)] px-4 py-3"
      >
        <span className="text-ion">{">"}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="terminal-cursor flex-1 bg-transparent font-mono text-sm text-[var(--text-primary)] outline-none"
          placeholder="Type a command..."
          aria-label="Terminal command input"
          autoComplete="off"
          spellCheck={false}
        />
      </form>

      <div className="flex flex-wrap gap-2 border-t border-[var(--border-color)] px-4 py-3">
        {["help", "about", "skills", "projects", "contact", "resume"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="rounded-md border border-[var(--border-color)] px-2 py-1 font-mono text-[10px] uppercase text-[var(--text-muted)] transition hover:border-ion/40 hover:text-ion"
          >
            {cmd}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
