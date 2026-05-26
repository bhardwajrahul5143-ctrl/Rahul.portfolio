import { profile } from "@/data/profile";
import { skillPlanets } from "@/data/skills";
import { projects } from "@/data/projects";

export type TerminalLine = {
  type: "input" | "output" | "error" | "system";
  content: string;
};

const HELP_TEXT = `Available commands:
  help      — Show this help message
  about     — Bio and current focus
  skills    — List skill domains
  projects  — List featured projects
  contact   — Contact information
  resume    — Download resume
  clear     — Clear terminal
  nav <id>  — Jump to section (intro|galaxy|timeline|projects|terminal|vault|contact)`;

export function executeCommand(input: string): TerminalLine[] {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return [];

  const [cmd, ...args] = trimmed.split(/\s+/);

  switch (cmd) {
    case "help":
      return [{ type: "output", content: HELP_TEXT }];
    case "about":
      return [
        { type: "output", content: `${profile.name} — ${profile.title}` },
        { type: "output", content: profile.location },
        { type: "output", content: "" },
        { type: "output", content: profile.bio },
        { type: "system", content: `Status: ${profile.availability}` },
      ];
    case "skills":
      return skillPlanets.flatMap((s) => [
        { type: "output", content: `▸ ${s.name}` },
        { type: "output", content: `  ${s.expertise.slice(0, 3).join(" · ")}` },
      ]);
    case "projects":
      return projects
        .filter((p) => p.featured)
        .flatMap((p) => [
          { type: "output", content: `▸ ${p.title} (${p.year})` },
          { type: "output", content: `  ${p.description}` },
          ...(p.liveUrl
            ? [{ type: "output" as const, content: `  → ${p.liveUrl}` }]
            : []),
        ]);
    case "contact":
      return [
        { type: "output", content: `Email:    ${profile.email}` },
        { type: "output", content: `GitHub:   ${profile.github}` },
        { type: "output", content: `LinkedIn: ${profile.linkedin}` },
        { type: "output", content: `Twitter:  ${profile.twitter}` },
      ];
    case "resume": {
      const url = process.env.NEXT_PUBLIC_RESUME_URL ?? "/rahul-kumar-resume.pdf";
      return [
        {
          type: "system",
          content: `Resume available at: ${url}`,
        },
        { type: "output", content: "Opening resume in new tab..." },
      ];
    }
    case "clear":
      return [{ type: "system", content: "__CLEAR__" }];
    case "nav": {
      const section = args[0];
      const valid = [
        "intro",
        "galaxy",
        "timeline",
        "projects",
        "terminal",
        "vault",
        "contact",
      ];
      if (!section || !valid.includes(section)) {
        return [
          {
            type: "error",
            content: `Invalid section. Use: ${valid.join(", ")}`,
          },
        ];
      }
      return [{ type: "system", content: `__NAV__${section}` }];
    }
    default:
      return [
        {
          type: "error",
          content: `Unknown command: "${cmd}". Type "help" for available commands.`,
        },
      ];
  }
}

export const BOOT_LINES: TerminalLine[] = [
  { type: "system", content: "RK-OS v3.7.1 — Rahul Kumar Command Center" },
  { type: "system", content: "Connection secure · Neural link established" },
  { type: "output", content: 'Type "help" to explore the universe.' },
];
