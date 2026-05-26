export type SkillPlanet = {
  id: string;
  name: string;
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  expertise: string[];
  projects: string[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  year: number;
  featured: boolean;
};

export type ProjectCategory =
  | "all"
  | "web"
  | "mobile"
  | "ai"
  | "opensource"
  | "enterprise";

export type TimelineEvent = {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
  type: "work" | "education" | "milestone";
};

export type Achievement = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
};

export type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type TerminalCommand = "help" | "about" | "skills" | "projects" | "contact" | "resume" | "clear" | "nav";
